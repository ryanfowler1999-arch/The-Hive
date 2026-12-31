import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { allBoards, type BoardData } from "./boards";
import { matchedIndex, normalize } from "./matching";
import { ctDay } from "./daily";
import { depthForTiers } from "./depth";
import {
  consensusTier,
  duelKey,
  encodeDuelToken,
  reverseScore,
  sanitizeName,
  verifyDuelToken,
  type DuelPayload,
} from "./minigames";
import { premiumCookieName, verifyPremiumToken } from "./premium";
import { premiumEnabled } from "../../premium-config";
import { dailyBoardIndexForDate, isArchiveDate, parseMode, type Mode } from "./modes";

export const dynamic = "force-dynamic";

const tierPoints = [50, 34, 18, 0];
const roundMs = 20_000;
type Progress = { guesses: string[]; deadline: number | null };
const secret = () => process.env.HIVE_GAME_SECRET;
const sign = (value: string) => createHmac("sha256", secret()!).update(value).digest();

// One signed progress cookie per mode, so archive/practice/reverse/duel
// never consume or disturb the daily one-play state. A duel on today's
// date still uses only the duel cookie, never the daily one.
const cookieFor: Record<Mode, string> = {
  daily: "hive-survey-v1",
  archive: "hive-archive-v1",
  practice: "hive-practice-v1",
  reverse: "hive-reverse-v1",
  duel: "hive-duel-v1",
};

type Context = {
  mode: Mode;
  /** Board identity: CT date (daily/archive/duel) or "<mode>-<boardIndex>". */
  date: string;
  board: BoardData;
  boardIndex: number;
  resetsAt: number;
  premium: boolean;
  /** Verified challenger payload; duel mode only. */
  duel?: DuelPayload;
};

function isPremium(request: NextRequest): boolean {
  return verifyPremiumToken(secret(), request.cookies.get(premiumCookieName)?.value);
}

function checkoutAvailable(): boolean {
  // Premium hidden while ads are down: flag off = no checkout offered,
  // even though the Stripe key/code remain configured.
  return premiumEnabled && Boolean(process.env.STRIPE_SECRET_KEY);
}

// Daily reset is midnight Central (America/Chicago), DST-aware — see daily.ts.
// Reverse and duel are free; only archive/practice require premium.
function resolveContext(
  request: NextRequest,
  mode: Mode,
  archiveDate: unknown,
  token?: unknown,
): Context | { error: string; status: number } {
  const premium = isPremium(request);
  const today = ctDay(Date.now());
  if (mode === "daily") {
    const boardIndex = dailyBoardIndexForDate(today.date, allBoards.length);
    return { mode, date: today.date, board: allBoards[boardIndex]!, boardIndex, resetsAt: today.resetsAt, premium };
  }
  if (mode === "duel") {
    const duel = verifyDuelToken(secret(), typeof token === "string" ? token : null);
    if (!duel) return { error: "That duel link is invalid or has been tampered with.", status: 400 };
    const boardIndex = dailyBoardIndexForDate(duel.date, allBoards.length);
    return { mode, date: duel.date, board: allBoards[boardIndex]!, boardIndex, resetsAt: today.resetsAt, premium, duel };
  }
  if (mode === "reverse") {
    // Board chosen by the reverse cookie if present (see randomBoardContext),
    // otherwise random. The placeholder index here is replaced in GET/POST.
    return { mode, date: "reverse", board: allBoards[0]!, boardIndex: -1, resetsAt: today.resetsAt, premium };
  }
  if (premiumEnabled && !premium) {
    return { error: "Archive and unlimited practice are part of Hive Premium.", status: 403 };
  }
  // Flag off: archive/practice are free for everyone — no paywall trap
  // while Premium purchase is hidden. Premium cookie still honored.
  if (mode === "archive") {
    if (!isArchiveDate(archiveDate, today.date)) {
      return { error: "Pick a past date within the last two years for the archive.", status: 400 };
    }
    const boardIndex = dailyBoardIndexForDate(archiveDate, allBoards.length);
    return { mode, date: archiveDate, board: allBoards[boardIndex]!, boardIndex, resetsAt: today.resetsAt, premium };
  }
  // Practice: board chosen by the practice cookie if present (see
  // randomBoardContext), otherwise random. Placeholder replaced in GET/POST.
  return { mode, date: "practice", board: allBoards[0]!, boardIndex: -1, resetsAt: today.resetsAt, premium };
}

type Saved = Progress & { date: string; boardIndex?: number; duelKey?: string };

function readSaved(request: NextRequest, mode: Mode): Saved | null {
  const [payload, signature] = request.cookies.get(cookieFor[mode])?.value.split(".") ?? [];
  if (!payload || !signature) return null;
  const expected = sign(payload);
  const received = Buffer.from(signature, "base64url");
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;
  try {
    return JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
  } catch {
    return null;
  }
}

function progressFor(request: NextRequest, ctx: Context): Progress {
  const saved = readSaved(request, ctx.mode);
  if (!saved || saved.date !== ctx.date) return { guesses: [], deadline: null };
  // Board changed under the same date (the Dec 31, 2026 expansion swapped
  // that day's board midday): guesses made against the old board must not
  // be graded against the new one — reset today instead.
  if (typeof saved.boardIndex === "number" && saved.boardIndex !== ctx.boardIndex) {
    return { guesses: [], deadline: null };
  }
  // A different duel resets even on the same board date; the same duel
  // link resumes where it left off.
  if (ctx.mode === "duel" && saved.duelKey !== duelKey(ctx.duel!)) {
    return { guesses: [], deadline: null };
  }
  const guesses = Array.isArray(saved.guesses)
    ? saved.guesses.filter((guess): guess is string => typeof guess === "string").slice(0, ctx.board.length)
    : [];
  return { guesses, deadline: typeof saved.deadline === "number" ? saved.deadline : null };
}

// Practice/reverse board lives in its cookie so a refresh keeps the same
// board; a fresh game (no cookie / explicit new) picks a random board.
// Identity is "practice-<boardIndex>" / "reverse-<boardIndex>".
function randomBoardContext(request: NextRequest, base: Context, forceNew: boolean): Context {
  const saved = forceNew ? null : readSaved(request, base.mode);
  const savedIndex = saved && typeof saved.boardIndex === "number" ? saved.boardIndex : null;
  const boardIndex = savedIndex !== null && savedIndex >= 0 && savedIndex < allBoards.length
    ? savedIndex
    : Math.floor(Math.random() * allBoards.length);
  return { ...base, boardIndex, board: allBoards[boardIndex]!, date: `${base.mode}-${boardIndex}` };
}

function reveal(board: BoardData, guesses: string[], mode: Mode) {
  return board.slice(0, guesses.length).map(({ prompt, responses }, index) => {
    const groups = responses.map(({ label, aliases }) => [label, ...aliases].join("|"));
    const matched = matchedIndex(groups, guesses[index]);
    // Reverse inverts scoring: rarest cluster is tier 0 / 50 points, the
    // top consensus answer is tier 2 but only 5 points (see minigames.ts).
    const { tier, points } = mode === "reverse"
      ? reverseScore(matched, responses.length)
      : { tier: consensusTier(matched), points: tierPoints[consensusTier(matched)] ?? 0 };
    const total = responses.reduce((sum, row) => sum + row.count, 0);
    const choices = responses.map((row, i) => ({
      label: row.label,
      pct: Math.round(row.count / total * 1000) / 10,
      tier: mode === "reverse" ? reverseScore(i, responses.length).tier : consensusTier(i),
    }));
    return { prompt, choices, matched, tier, guess: guesses[index], points };
  });
}

function response(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

function state(ctx: Context, progress: Progress) {
  const { guesses, deadline } = progress;
  const graded = reveal(ctx.board, guesses, ctx.mode);
  const tiers = graded.map(row => row.tier);
  return {
    mode: ctx.mode,
    date: ctx.date,
    boardIndex: ctx.boardIndex,
    resetsAt: ctx.resetsAt,
    tiers,
    score: graded.reduce((sum, row) => sum + row.points, 0),
    depth: depthForTiers(tiers),
    // Challenger to beat; null outside duel mode.
    duel: ctx.duel
      ? {
          name: ctx.duel.name ?? null,
          date: ctx.duel.date,
          score: ctx.duel.score,
          depth: ctx.duel.depth,
          tiers: ctx.duel.tiers,
        }
      : null,
    deadline,
    real: true,
    maxPoints: ctx.board.length * tierPoints[0],
    serverNow: Date.now(),
    premium: ctx.premium,
    checkoutAvailable: checkoutAvailable(),
    premiumEnabled,
    last: graded.length ? { guess: graded.at(-1)!.guess, points: graded.at(-1)!.points } : null,
    count: guesses.length,
    prompt: deadline ? ctx.board[guesses.length]?.prompt ?? null : null,
    results: guesses.length === ctx.board.length ? graded : null,
  };
}

function contextError(request: NextRequest, ctx: { error: string; status: number }) {
  return response(
    { error: ctx.error, premiumRequired: ctx.status === 403, premium: isPremium(request), checkoutAvailable: checkoutAvailable() },
    ctx.status,
  );
}

export function GET(request: NextRequest) {
  if (!secret()) return response({ error: "The hive is missing its server configuration." }, 503);
  const params = request.nextUrl.searchParams;
  const mode = parseMode(params.get("mode"));
  let ctx = resolveContext(request, mode, params.get("date"), params.get("token"));
  if ("error" in ctx) return contextError(request, ctx);
  if (mode === "practice" || mode === "reverse") {
    const fresh = params.get("new") === "1";
    ctx = randomBoardContext(request, ctx, fresh);
    const progress = progressFor(request, ctx);
    // Persist the chosen board so POSTs land on the same board.
    const saved = readSaved(request, mode);
    if (fresh || !saved || saved.date !== ctx.date) return save(ctx, progress);
    return response(state(ctx, progress));
  }
  return response(state(ctx, progressFor(request, ctx)));
}

// Mint a duel token from a completed run. Only the server's own progress
// counts — the client cannot claim a score — and only daily/archive/duel
// boards are duelable (their identity is a date the token can carry).
function createDuel(request: NextRequest, body: Record<string, unknown>) {
  const mode = parseMode(body?.mode);
  if (body?.mode !== mode || mode === "practice" || mode === "reverse") {
    return response(
      { error: "Duels can only be created from a finished daily, archive, or duel board — practice and reverse boards have no date to challenge on." },
      400,
    );
  }
  const ctx = resolveContext(request, mode, body?.archiveDate ?? body?.date, body?.token);
  if ("error" in ctx) return contextError(request, ctx);
  if ((body?.date !== undefined && body.date !== ctx.date) ||
      (body?.boardIndex !== undefined && body.boardIndex !== ctx.boardIndex)) {
    return response({ ...state(ctx, progressFor(request, ctx)), error: "The board changed. Your progress is up to date." }, 409);
  }
  const progress = progressFor(request, ctx);
  if (progress.guesses.length !== ctx.board.length) {
    return response({ ...state(ctx, progress), error: "Finish all seven questions before creating a duel." }, 409);
  }
  const graded = reveal(ctx.board, progress.guesses, ctx.mode);
  const tiers = graded.map(row => row.tier);
  const name = sanitizeName(body?.name);
  const challenger: DuelPayload = {
    v: 1,
    date: ctx.date,
    score: graded.reduce((sum, row) => sum + row.points, 0),
    depth: depthForTiers(tiers),
    tiers,
    ...(name ? { name } : {}),
  };
  const duelToken = encodeDuelToken(secret()!, challenger);
  return response({
    duelToken,
    duelPath: `/duel?c=${duelToken}`,
    challenger: { name: name ?? null, date: challenger.date, score: challenger.score, depth: challenger.depth, tiers },
  });
}

export async function POST(request: NextRequest) {
  if (!secret()) return response({ error: "The hive is missing its server configuration." }, 503);
  const body = await request.json().catch(() => null);
  if (body?.action === "createDuel") return createDuel(request, body);
  const mode = parseMode(body?.mode);
  let ctx = resolveContext(request, mode, body?.archiveDate ?? body?.date, body?.token);
  if ("error" in ctx) return contextError(request, ctx);
  if (mode === "practice" || mode === "reverse") {
    ctx = randomBoardContext(request, ctx, body?.action === "newPractice" || body?.action === "newReverse");
  }
  if (body?.action === "newPractice" || body?.action === "newReverse") {
    const expected = body.action === "newPractice" ? "practice" : "reverse";
    if (mode !== expected) return response({ error: `${expected === "practice" ? "Practice" : "Reverse"} only.` }, 400);
    return save(ctx, { guesses: [], deadline: null });
  }
  const progress = progressFor(request, ctx);
  const { guesses, deadline } = progress;
  if (body?.date !== ctx.date || body.boardIndex !== ctx.boardIndex ||
      body.index !== guesses.length || guesses.length >= ctx.board.length) {
    return response({ ...state(ctx, progress), error: "The board changed. Your progress is up to date." }, 409);
  }
  if (body.action === "start") {
    return save(ctx, { guesses, deadline: deadline ?? Date.now() + roundMs });
  }
  if (!deadline) return response({ error: "Start the question first." }, 400);
  if (Date.now() >= deadline) return save(ctx, { guesses: [...guesses, ""], deadline: null });
  const guess = typeof body.guess === "string" ? body.guess.trim() : "";
  if (body.action === "expire") return response(state(ctx, progress));
  if (guess.length > 60 || !normalize(guess)) return response({ error: "Enter a guess with 1–60 characters." }, 400);
  return save(ctx, { guesses: [...guesses, guess], deadline: null });
}

function save(ctx: Context, progress: Progress) {
  const payload = Buffer.from(JSON.stringify({
    date: ctx.date,
    boardIndex: ctx.boardIndex,
    ...(ctx.mode === "duel" ? { duelKey: duelKey(ctx.duel!) } : {}),
    ...progress,
  })).toString("base64url");
  const result = response(state(ctx, progress));
  result.cookies.set(cookieFor[ctx.mode], `${payload}.${sign(payload).toString("base64url")}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/hive",
    // Daily expires at midnight CT; other modes get a week to finish.
    expires: new Date(ctx.mode === "daily" ? ctx.resetsAt : Date.now() + 7 * 86_400_000),
  });
  return result;
}

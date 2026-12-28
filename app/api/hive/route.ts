import { createHmac, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { allBoards, type BoardData } from "./boards";
import { matches, normalize } from "./matching";
import { ctDay } from "./daily";
import { premiumCookieName, verifyPremiumToken } from "./premium";
import { boardIndexForDate, isArchiveDate, parseMode, type Mode } from "./modes";

export const dynamic = "force-dynamic";

const tierFor = (index: number) => index < 0 ? -1 : index === 0 ? 0 : index < 3 ? 1 : 2;
const tierPoints = [50, 34, 18];
const roundMs = 20_000;
type Progress = { guesses: string[]; deadline: number | null };
const secret = () => process.env.HIVE_GAME_SECRET;
const sign = (value: string) => createHmac("sha256", secret()!).update(value).digest();

// One signed progress cookie per mode, so archive/practice never consume or
// disturb the daily one-play state.
const cookieFor: Record<Mode, string> = {
  daily: "hive-survey-v1",
  archive: "hive-archive-v1",
  practice: "hive-practice-v1",
};

type Context = {
  mode: Mode;
  /** Board identity: CT date (daily/archive) or "practice-<boardIndex>". */
  date: string;
  board: BoardData;
  boardIndex: number;
  resetsAt: number;
  premium: boolean;
};

function isPremium(request: NextRequest): boolean {
  return verifyPremiumToken(secret(), request.cookies.get(premiumCookieName)?.value);
}

function checkoutAvailable(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

// Daily reset is midnight Central (America/Chicago), DST-aware — see daily.ts.
function resolveContext(request: NextRequest, mode: Mode, archiveDate: unknown): Context | { error: string; status: number } {
  const premium = isPremium(request);
  const today = ctDay(Date.now());
  if (mode === "daily") {
    const boardIndex = boardIndexForDate(today.date, allBoards.length);
    return { mode, date: today.date, board: allBoards[boardIndex]!, boardIndex, resetsAt: today.resetsAt, premium };
  }
  if (!premium) {
    return { error: "Archive and unlimited practice are part of Hive Premium.", status: 403 };
  }
  if (mode === "archive") {
    if (!isArchiveDate(archiveDate, today.date)) {
      return { error: "Pick a past date within the last two years for the archive.", status: 400 };
    }
    const boardIndex = boardIndexForDate(archiveDate, allBoards.length);
    return { mode, date: archiveDate, board: allBoards[boardIndex]!, boardIndex, resetsAt: today.resetsAt, premium };
  }
  // Practice: board chosen by the practice cookie if present (see readProgress),
  // otherwise random. The placeholder index here is replaced in GET/POST.
  return { mode, date: "practice", board: allBoards[0]!, boardIndex: -1, resetsAt: today.resetsAt, premium };
}

function readSaved(request: NextRequest, mode: Mode): (Progress & { date: string; boardIndex?: number }) | null {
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
  return { guesses: saved.guesses ?? [], deadline: saved.deadline ?? null };
}

// Practice board lives in its cookie so a refresh keeps the same board;
// a fresh practice game (no cookie / explicit new) picks a random board.
function practiceContext(request: NextRequest, base: Context, forceNew: boolean): Context {
  const saved = forceNew ? null : readSaved(request, "practice");
  const savedIndex = saved && typeof saved.boardIndex === "number" ? saved.boardIndex : null;
  const boardIndex = savedIndex !== null && savedIndex >= 0 && savedIndex < allBoards.length
    ? savedIndex
    : Math.floor(Math.random() * allBoards.length);
  return { ...base, boardIndex, board: allBoards[boardIndex]!, date: `practice-${boardIndex}` };
}

function reveal(board: BoardData, guesses: string[]) {
  return board.slice(0, guesses.length).map(({ prompt, responses }, index) => {
    const groups = responses.map(({ label, aliases }) => [label, ...aliases].join("|"));
    const exact = groups.findIndex(group => matches(group, guesses[index], false));
    const partial = groups.flatMap((group, i) => matches(group, guesses[index], true) ? [i] : []);
    const matched = exact >= 0 ? exact : partial.length === 1 ? partial[0] : -1;
    const tier = tierFor(matched);
    const points = tierPoints[tier] ?? 0;
    const total = responses.reduce((sum, row) => sum + row.count, 0);
    const choices = responses.map((row, i) => ({
      label: row.label,
      pct: Math.round(row.count / total * 1000) / 10,
      tier: tierFor(i),
    }));
    return { prompt, choices, matched, tier, guess: guesses[index], points };
  });
}

function response(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

function state(ctx: Context, progress: Progress) {
  const { guesses, deadline } = progress;
  const graded = reveal(ctx.board, guesses);
  return {
    mode: ctx.mode,
    date: ctx.date,
    boardIndex: ctx.boardIndex,
    resetsAt: ctx.resetsAt,
    tiers: graded.map(row => row.tier),
    deadline,
    real: true,
    maxPoints: ctx.board.length * tierPoints[0],
    serverNow: Date.now(),
    premium: ctx.premium,
    checkoutAvailable: checkoutAvailable(),
    last: graded.length ? { guess: graded.at(-1)!.guess, points: graded.at(-1)!.points } : null,
    count: guesses.length,
    prompt: deadline ? ctx.board[guesses.length]?.prompt ?? null : null,
    results: guesses.length === ctx.board.length ? graded : null,
  };
}

export function GET(request: NextRequest) {
  if (!secret()) return response({ error: "The hive is missing its server configuration." }, 503);
  const params = request.nextUrl.searchParams;
  const mode = parseMode(params.get("mode"));
  let ctx = resolveContext(request, mode, params.get("date"));
  if ("error" in ctx) {
    return response({ error: ctx.error, premiumRequired: ctx.status === 403, premium: isPremium(request), checkoutAvailable: checkoutAvailable() }, ctx.status);
  }
  if (mode === "practice") {
    const fresh = params.get("new") === "1";
    ctx = practiceContext(request, ctx, fresh);
    const progress = progressFor(request, ctx);
    // Persist the chosen practice board so POSTs land on the same board.
    if (fresh || !readSaved(request, "practice")) return save(ctx, progress);
    return response(state(ctx, progress));
  }
  return response(state(ctx, progressFor(request, ctx)));
}

export async function POST(request: NextRequest) {
  if (!secret()) return response({ error: "The hive is missing its server configuration." }, 503);
  const body = await request.json().catch(() => null);
  const mode = parseMode(body?.mode);
  let ctx = resolveContext(request, mode, body?.archiveDate ?? body?.date);
  if ("error" in ctx) {
    return response({ error: ctx.error, premiumRequired: ctx.status === 403, premium: isPremium(request), checkoutAvailable: checkoutAvailable() }, ctx.status);
  }
  if (mode === "practice") ctx = practiceContext(request, ctx, body?.action === "newPractice");
  if (body?.action === "newPractice") {
    if (mode !== "practice") return response({ error: "Practice only." }, 400);
    return save(ctx, { guesses: [], deadline: null });
  }
  const progress = progressFor(request, ctx);
  const { guesses, deadline } = progress;
  if (body?.date !== ctx.date || body.index !== guesses.length || guesses.length >= ctx.board.length) {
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
  const payload = Buffer.from(JSON.stringify({ date: ctx.date, boardIndex: ctx.boardIndex, ...progress })).toString("base64url");
  const result = response(state(ctx, progress));
  result.cookies.set(cookieFor[ctx.mode], `${payload}.${sign(payload).toString("base64url")}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/hive",
    // Daily expires at midnight CT; archive/practice get a week to finish.
    expires: new Date(ctx.mode === "daily" ? ctx.resetsAt : Date.now() + 7 * 86_400_000),
  });
  return result;
}

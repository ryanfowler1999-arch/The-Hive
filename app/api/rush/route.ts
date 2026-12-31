import { createHmac, randomInt, timingSafeEqual } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { allBoards } from "../hive/boards";
import { matchedIndex } from "../hive/matching";
import { consensusTier, rushEarned, RUSH_DURATION_MS } from "../hive/minigames";
import { premiumCookieName, verifyPremiumToken } from "../hive/premium";

export const dynamic = "force-dynamic";

// Hive Rush: 60 seconds, prompts drawn without repeats from all 700
// (100 boards x 7). The whole session lives in one signed httpOnly cookie;
// the client only ever sees the current prompt text, never answer lists.
// After answering it learns that prompt's matched/top labels (in `last`)
// so it can show a verdict — nothing about upcoming prompts leaks.
const cookieName = "hive-rush-v1";
const secret = () => process.env.HIVE_GAME_SECRET;
const sign = (value: string) => createHmac("sha256", secret()!).update(value).digest();

// Flat prompt pool: promptId = boardIndex * 7 + questionIndex.
const pool = allBoards.flatMap((board) => board);

type Last = {
  prompt: string;
  guess: string;
  matchedLabel: string | null;
  topLabel: string;
};

type Session = {
  promptIds: number[];
  index: number;
  score: number;
  streak: number;
  bestStreak: number;
  correct: number;
  endsAt: number;
  finished: boolean;
  last: Last | null;
};

function isPremium(request: NextRequest): boolean {
  return verifyPremiumToken(secret(), request.cookies.get(premiumCookieName)?.value);
}

function response(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { "Cache-Control": "private, no-store" } });
}

function readSession(request: NextRequest): Session | null {
  const [payload, signature] = request.cookies.get(cookieName)?.value.split(".") ?? [];
  if (!payload || !signature) return null;
  const expected = sign(payload);
  const received = Buffer.from(signature, "base64url");
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null;
  try {
    const saved = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (
      !Array.isArray(saved.promptIds) ||
      !saved.promptIds.every((id: unknown) => Number.isInteger(id) && (id as number) >= 0 && (id as number) < pool.length) ||
      new Set(saved.promptIds).size !== saved.promptIds.length ||
      !Number.isInteger(saved.index) || saved.index < 0 || saved.index > saved.promptIds.length ||
      typeof saved.endsAt !== "number"
    ) {
      return null;
    }
    return {
      promptIds: saved.promptIds,
      index: saved.index,
      score: saved.score ?? 0,
      streak: saved.streak ?? 0,
      bestStreak: saved.bestStreak ?? 0,
      correct: saved.correct ?? 0,
      endsAt: saved.endsAt,
      finished: saved.finished === true,
      last: saved.last ?? null,
    };
  } catch {
    return null;
  }
}

function state(request: NextRequest, session: Session | null) {
  const finished = session !== null && (session.finished || session.index >= session.promptIds.length);
  return {
    prompt: session && !finished ? pool[session.promptIds[session.index]!]!.prompt : null,
    endsAt: session?.endsAt ?? null,
    serverNow: Date.now(),
    score: session?.score ?? 0,
    streak: session?.streak ?? 0,
    bestStreak: session?.bestStreak ?? 0,
    correct: session?.correct ?? 0,
    count: session?.index ?? 0,
    finished: session ? finished : false,
    premium: isPremium(request),
    last: session?.last ?? null,
  };
}

function save(request: NextRequest, session: Session, extra: Record<string, unknown> = {}) {
  const payload = Buffer.from(JSON.stringify(session)).toString("base64url");
  const result = response({ ...state(request, session), ...extra });
  result.cookies.set(cookieName, `${payload}.${sign(payload).toString("base64url")}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api/rush",
    // Keep the final result readable briefly after the clock runs out;
    // starting again always replaces the session.
    expires: new Date(session.endsAt + 10 * 60_000),
  });
  return result;
}

function shuffledPromptIds(): number[] {
  const ids = pool.map((_, id) => id);
  for (let i = ids.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [ids[i], ids[j]] = [ids[j]!, ids[i]!];
  }
  return ids;
}

export function GET(request: NextRequest) {
  if (!secret()) return response({ error: "The hive is missing its server configuration." }, 503);
  const session = readSession(request);
  if (!session) return response(state(request, null));
  if (!session.finished && Date.now() >= session.endsAt) {
    return save(request, { ...session, finished: true });
  }
  return response(state(request, session));
}

export async function POST(request: NextRequest) {
  if (!secret()) return response({ error: "The hive is missing its server configuration." }, 503);
  const body = await request.json().catch(() => null);

  if (body?.action === "start") {
    const session: Session = {
      promptIds: shuffledPromptIds(),
      index: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      correct: 0,
      endsAt: Date.now() + RUSH_DURATION_MS,
      finished: false,
      last: null,
    };
    return save(request, session);
  }

  if (body?.action !== "answer") {
    return response({ error: "Unknown rush action." }, 400);
  }

  const session = readSession(request);
  if (!session) {
    return response({ ...state(request, null), error: "Start a rush first." }, 400);
  }
  if (session.finished || session.index >= session.promptIds.length || Date.now() >= session.endsAt) {
    // Late answers earn nothing and do not advance the session.
    return save(request, { ...session, finished: true }, {
      tier: 3,
      base: 0,
      multiplier: 1,
      earned: 0,
    });
  }

  const guess = typeof body.guess === "string" ? body.guess.trim() : null;
  if (guess === null || guess.length > 60) {
    return response({ ...state(request, session), error: "Enter a guess with at most 60 characters." }, 400);
  }

  const current = pool[session.promptIds[session.index]!]!;
  const groups = current.responses.map(({ label, aliases }) => [label, ...aliases].join("|"));
  const matched = guess ? matchedIndex(groups, guess) : -1;
  const tier = consensusTier(matched);
  const { base, multiplier, earned } = rushEarned(tier, session.streak);
  const streak = matched >= 0 ? session.streak + 1 : 0;
  const next: Session = {
    ...session,
    index: session.index + 1,
    score: session.score + earned,
    streak,
    bestStreak: Math.max(session.bestStreak, streak),
    correct: session.correct + (matched >= 0 ? 1 : 0),
    finished: session.index + 1 >= session.promptIds.length,
    last: {
      prompt: current.prompt,
      guess,
      matchedLabel: matched >= 0 ? current.responses[matched]!.label : null,
      topLabel: current.responses[0]!.label,
    },
  };
  return save(request, next, { tier, base, multiplier, earned });
}

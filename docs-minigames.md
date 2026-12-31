# Hive Mind mini-games — server contract

Reverse Hive, Duels, and Hive Rush. All three are **free** (no premium
gate; the `premium` flag is still reported in state so the client can show
Premium upsells). All game state lives in HMAC-signed httpOnly cookies
keyed by `HIVE_GAME_SECRET`, same pattern as the daily game. The server
never sends answer lists for unanswered prompts.

Pure logic lives in `app/api/hive/minigames.ts` (unit-tested by
`tests/minigames.test.mjs`); routes are `app/api/hive/route.ts`
(reverse/duel/createDuel) and `app/api/rush/route.ts`.

## Shared hive state shape

`GET /api/hive?mode=…` and every `POST /api/hive` return the existing
state shape (`mode`, `date`, `boardIndex`, `resetsAt`, `tiers`,
`deadline`, `real`, `maxPoints`, `serverNow`, `premium`,
`checkoutAvailable`, `last`, `count`, `prompt`, `results`), plus:

- `score` — total points so far this run.
- `depth` — total depth so far (steps +3/+2/+1/0 by tier, queen at 15).
- `duel` — challenger `{name, date, score, depth, tiers}` in duel mode,
  otherwise `null`. `name` is `null` for an anonymous challenger.

Tiers are always 0–3 (0 best … 3 no match/timeout). Note: misses used to
be reported as tier `-1`; they are now tier `3` in every mode, matching
`depth.ts`. `results[].choices[].tier` uses the mode's tier mapping.

Per-question timing is unchanged for reverse/duel: `POST
{mode, date, index, action: "start"}` starts a 20s server deadline,
`action: "guess"` with `guess` answers, `action: "expire"` after the
deadline records a miss. Wrong `date`/`index` returns 409 with fresh
state. Guesses are 1–60 characters.

## Reverse Hive (`mode: "reverse"`)

Unlimited random board, cookie `hive-reverse-v1`. Board identity is
`reverse-<boardIndex>` (distinct from `practice-<boardIndex>`), so POSTs
echo that as `date`.

- `GET /api/hive?mode=reverse` — resume the cookie's board.
- `GET /api/hive?mode=reverse&new=1` — fresh random board, progress reset.
- `POST {mode:"reverse", date, index, action:"start"|"guess"|"expire", guess}`
- `POST {mode:"reverse", action:"newReverse"}` — fresh board (mirror of
  `newPractice`).

Scoring is inverted — the rarest recorded answer wins. Points are
rank-based; tier (depth/UI) is separate, and they deliberately diverge
for the top consensus answer:

| matched cluster        | points | tier | depth |
|------------------------|--------|------|-------|
| rarest (last)          | 50     | 0    | +3    |
| next two rarest        | 34     | 1    | +2    |
| any other recorded     | 18     | 2    | +1    |
| top consensus answer   | 5      | 2    | +1    |
| no match / timeout     | 0      | 3    | +0    |

So the obvious answer still descends like any recorded answer but scores
almost nothing, and a matched answer never feels like a miss.
`choices[]` in the reveal use the same tier mapping (top answer groups
with the other tier-2 rows); `results[].points` carries the rank-based
points. Max score is still 350.

## Duels

A duel link challenges someone to beat a completed run on the same board.

### Creating a duel

`POST /api/hive {action:"createDuel", mode, date, archiveDate?, token?, name?}`

- `mode` is `"daily"`, `"archive"`, or `"duel"` (re-challenging from a
  duel you just played). `"practice"` and `"reverse"` return 400 — those
  boards have no date identity a token can carry.
- The server checks its own signed progress cookie for that mode: all 7
  questions must be answered, otherwise 409. Score/depth/tiers are
  computed from the server reveal; the client cannot claim a score.
- `name` is optional, sanitized server-side (control chars/angle brackets
  stripped, whitespace collapsed, max 24 chars).
- Returns `{duelToken, duelPath: "/duel?c=<token>", challenger:
  {name, date, score, depth, tiers}}`.

The token is an HMAC-signed payload `{v:1, date, score, depth, tiers,
name?}` (domain-separated signing input). It contains no prompts or
answers; the board is re-derived from `date` server-side. Payload ranges
are validated on verify (real date, score 0–350, depth 0–21, 7 tiers
0–3), so even a correctly-signed nonsense payload is rejected.

### Playing a duel

- `GET /api/hive?mode=duel&token=<token>` — state with `duel` challenger
  info; `date` is the token's date. Invalid/tampered token → 400.
- `POST {mode:"duel", token, date, index, action, guess}` — same
  start/guess/expire flow and normal consensus scoring.

Progress cookie `hive-duel-v1` is keyed by a hash of the challenger's
date+score+depth+tiers: refreshing the same duel link resumes, opening a
different duel resets (even on the same board date), and a duel never
touches the daily cookie — dueling on today's board does not consume or
disturb the daily one-play state.

## Hive Rush (`/api/rush`)

60 seconds, prompts drawn without repeats from all 700 (100 boards × 7),
shuffled server-side. Session cookie `hive-rush-v1` holds
`{promptIds, index, score, streak, bestStreak, correct, endsAt,
finished, last}`; the client only sees the current prompt text.

- `POST {action:"start"}` — new session (always resets). Returns state:
  `{prompt, endsAt, serverNow, score, streak, bestStreak, correct,
  count, finished:false, premium, last:null}`.
- `POST {action:"answer", guess}` — graded server-side against the
  current prompt with the normal matching/tier rules. Base points by
  tier: 50/34/18/0. Multiplier `1 + min(streakBefore, 10) * 0.1` for
  matched answers (10+ streak = double); `earned = round(base *
  multiplier)`. Streak increments on a match, resets on a miss; an empty
  guess is a skip (miss, advances). Guesses over 60 chars → 400, no
  advance. Returns state plus `{tier, base, multiplier, earned, last:
  {prompt, guess, matchedLabel, topLabel}}` where `prompt` is the next
  prompt (or `null` when finished). Only the just-answered prompt's
  matched/top labels are revealed — never upcoming answers.
- `GET /api/rush` — current state to resume; no session returns
  `{prompt:null, finished:false, score:0, …}`. An expired session
  returns `finished:true` with the final score/streaks.
- Answers at/after `endsAt` earn nothing, don't advance, and return
  `finished:true` with `earned:0`. The clock is the server's; the client
  countdown is display-only (`endsAt`/`serverNow` are provided to sync).

## Anti-cheat notes

- **Signed state everywhere.** Progress, duel tokens, rush sessions, and
  premium are HMAC-signed; editing a cookie or token invalidates it.
  Duel scores can only be minted from server-verified completed runs.
- **No answer leakage.** Unanswered prompts expose only prompt text.
  Rush reveals only the answered prompt's top/matched labels. Duel
  tokens carry score/depth/tiers only.
- **Server clocks.** Hive deadlines (20s/question) and the rush deadline
  (60s) are enforced against server time; late answers score 0.
- **Monotonic progress.** Hive POSTs must match the server's `date` and
  `index` (409 otherwise); rush answers always advance `index`, so a
  prompt can't be re-answered within a session, and the prompt order is
  fixed at start inside the signed cookie.
- **Known stateless limits.** With no accounts/DB, a player can replay a
  stale signed cookie (e.g. re-answer a hive question, or restore an
  earlier rush session — though its `endsAt` doesn't move, so no extra
  time is gained) or clear cookies to replay reverse/rush freely. Scores
  are self-reported bragging rights only; nothing server-side ranks
  players, so this is acceptable. If leaderboards ever land, sessions
  need server-side storage with single-use nonces.
- **Rate limiting** is inherent: one answer per prompt, hard deadlines,
  60-char guess cap. There is no per-IP limiter; add one at the edge if
  abuse shows up.

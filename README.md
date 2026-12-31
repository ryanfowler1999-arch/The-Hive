# The Hive Mind

**Play it live: [thehivemind.me](https://thehivemind.me)**

A daily consensus game. Every day brings a new board of **7 prompts**, and
for each one you have **20 seconds** to guess the most common answer — not
the *right* answer, the answer everyone else would give. Match the hive and
you descend deeper toward the queen. Miss, and you simply hold still:
**depth never goes backwards.**

A new board rotates in at midnight Central (America/Chicago).

## How to play

1. Open [thehivemind.me](https://thehivemind.me) and start today's board.
2. You get 7 prompts, one at a time, with 20 seconds on the clock for each.
   Boards ramp from medium to hardest across the seven questions.
3. Type the answer you think most people would give. Each guess gets a
   verdict immediately:
   - **Hive-Minded** (the top answer) — 50 points, +3 depth
   - **Common Thought** (the next two answers) — 34 points, +2 depth
   - **Same Field** (any other recorded answer) — 18 points, +1 depth
   - **Wrong Hive** (no match, or time runs out) — 0 points, +0 depth
4. Depth is the sum of your steps (max 21) and never decreases. Reach
   **15 depth** to open the Queen's Chamber.
5. After all seven prompts, the full ranked answer breakdown for every
   question is revealed, so you can see exactly how the hive answered.

Exact aliases and unambiguous whole-word partial matches count, so spelling
variants of a recorded answer still score.

## Features

- **100 boards, 700 unique prompts** — the daily rotation runs in 100-day
  seeded-permutation cycles with no board repeat, so you won't see the same
  board twice in a cycle.
- **Hive vs Hive duels** — finish a board, generate a signed duel link, and
  challenge a friend to beat your score and depth on the exact same board.
  Playing a duel doesn't consume or disturb your daily game.
- **[Pollen Rush](https://thehivemind.me/rush)** (`/rush`) — a 60-second
  blitz: prompts drawn without repeats from all 700, with a streak
  multiplier that rewards consecutive matches.
- **[Reverse Hive](https://thehivemind.me/reverse)** (`/reverse`) — the
  daily game inverted: the *rarest* recorded answer wins, and the obvious
  top answer scores almost nothing. Unlimited free play.
- **Archive** — replay past daily boards (archive and unlimited practice
  are part of Hive Premium; the daily game and mini-games are free).
- **No accounts** — game state lives in signed cookies; answer lists stay
  server-side during play and are only revealed after you finish.

## A note on the answer data

Honesty up front: **most answer distributions in this game are
LLM-estimated priors, not real player or survey data.** 97 of the 100
boards (679 prompts) use estimated percentage shares for how a crowd would
likely answer; they are modeled, not measured. Treat the percentages as a
game board, not as statistics about real people.

The exception is 3 boards (21 prompts) built from the crowdsourced
development split of [ProtoQA](https://github.com/iesl/protoqa-data), by
Michael Boratko, Xiang Lorraine Li, Rajarshi Das, Tim O'Gorman, Dan Le, and
Andrew McCallum (source revision
`c6c5696cd0cc18d990499a431c2923cef8003104`; see
[ProtoQA: A Question Answering Dataset for Prototypical Common-Sense
Reasoning](https://arxiv.org/abs/2005.00771)). Those prompts use published
survey response counts, adapted as follows: the hardest, cleanest subset
was selected, one article was corrected, display labels come from the most
frequent response text in each published answer cluster, and clusters are
ordered by published count with alphabetical tie-breaking. Percentages use
the sum of included cluster counts for each question. ProtoQA data is
licensed under Creative Commons Attribution 4.0 International — see
`PROTOQA-LICENSE.txt`.

Because scoring matches against recorded answer groups, a perfectly valid
guess can occasionally fall outside the sample and score zero. See
`docs-estimated-boards-qa.md` for how the estimated boards were built and
checked.

## Tech stack

- [Next.js](https://nextjs.org) 15 (App Router) with React 19
- TypeScript 5
- [lucide-react](https://lucide.dev) icons
- Vercel Analytics
- Deployed on [Vercel](https://vercel.com); merging to `main` auto-deploys
  production at [thehivemind.me](https://thehivemind.me)
- No database — boards ship in the repo, state is signed cookies

## Run it locally

Requires Node.js 22+ and [pnpm](https://pnpm.io).

```bash
pnpm install --frozen-lockfile
```

Create `.env.local` with a strong private random value for the game secret
(used to sign game-state cookies):

```bash
HIVE_GAME_SECRET=<your-own-random-value>
```

Then start the dev server:

```bash
pnpm dev
```

Other scripts from `package.json`:

```bash
pnpm build   # production build (next build)
pnpm start   # serve the production build (next start)
```

Board data can be validated with:

```bash
node --experimental-strip-types scripts/validate-boards.mjs
```

## Repo guide

- `app/` — pages and UI (daily game, `/rush`, `/reverse`, `/duel`, plus
  about / how-to-play / FAQ / articles)
- `app/api/hive/` — server game logic: boards, daily rotation, matching,
  depth, and mini-games
- `app/api/rush/` — Pollen Rush session API
- `docs-minigames.md` — mini-game server contract
- `docs-estimated-boards-qa.md` — how the estimated boards were curated
- `tests/` — unit tests for daily rotation, depth, matching, and mini-games

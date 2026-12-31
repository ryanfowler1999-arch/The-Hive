# The Hive Mind

A daily consensus game. The server rotates seven-question survey boards at midnight Central (America/Chicago). Players have 20 seconds per question. Each guess gets a verdict immediately, and the full ranked answer breakdown appears after all seven.

## Run and deploy

Use Node.js 22+, run `pnpm install --frozen-lockfile`, then `pnpm dev`. Set `HIVE_GAME_SECRET` to a strong private random value in `.env.local`.

For Vercel, keep `HIVE_GAME_SECRET` in the Preview and Production environment variables. Upload the extracted files to the GitHub repository root and make sure the latest production deployment is Ready. This release needs no survey environment variables, database, or manual answer entry. It starts a fresh run for players.

## Survey data and scoring

Three of the 100 boards (21 prompts, interleaved in the legacy rotation) use response counts from the crowdsourced development split of [ProtoQA](https://github.com/iesl/protoqa-data), by Michael Boratko, Xiang Lorraine Li, Rajarshi Das, Tim O'Gorman, Dan Le, and Andrew McCallum. Source revision c6c5696cd0cc18d990499a431c2923cef8003104. See [ProtoQA: A Question Answering Dataset for Prototypical Common-Sense Reasoning](https://arxiv.org/abs/2005.00771). Licensed under Creative Commons Attribution 4.0 International. See PROTOQA-LICENSE.txt.

Adaptations: selected the hardest, cleanest subset of the prompts (v3 difficulty pass — gimme prompts with 47-87% top answers dropped, survivors regrouped into boards that ramp medium to hardest), corrected one article, chose display labels from the most frequent response text in each published answer cluster, and ordered clusters by published count with alphabetical tie-breaking. Percentages use the sum of included cluster counts for each question. The responses are from the published survey.

One answer earns 50 points; the next two earn 34; remaining recorded groups earn 18. Exact aliases and unambiguous whole-word partial matches count. Unrecognized answers and timeouts earn zero. This uses survey responses to score plausible alternatives, and some valid guesses may fall outside the sample. Answer groups remain server-side during play and are returned after the seventh guess. Survey source data is public.

Depth movement (`app/api/hive/depth.ts`): each verdict also moves the camera down the hive — Hive-Minded +3 depth, Common Thought +2, Same Field +1, Wrong Hive +0. Depth is the plain sum of steps and never goes backwards; a wrong answer holds the camera still, and the results screen stays at the final depth. The Queen's Chamber opens at 15 depth (max 21): with harder boards putting the top answer at ~28% mean share, a modelled strong run (3 top, 2 common, 1 same-field, 1 wrong) reaches 14 and a very strong run (4 top, 2 common, 1 same-field) reaches 17, so 15 is challenging but achievable without near-perfection (e.g. 3 top + 3 common, with one miss).

## Boards

100 boards rotate daily (midnight Central): 97 LLM-estimated boards
(`app/api/hive/estimated.ts`, 679 prompts) plus the 3 curated ProtoQA
survey boards. Dates before Dec 31, 2026 keep the legacy 30-board mapping
(ProtoQA interleaved at positions 7, 17, and 27); from Dec 31, 2026 the
rotation runs in 100-day seeded-permutation cycles with no board repeat,
serving the 70 new boards first. Every board ramps
medium to hardest across its seven questions (top-answer share
non-increasing; estimated tops 19-36%).
Estimated counts are percentage-share priors, not surveyed responses —
see `docs-estimated-boards-qa.md`. Validate with
`node --experimental-strip-types scripts/validate-boards.mjs`.

## Hive Premium ($5)

One-time Stripe Checkout purchase removes house ads and unlocks archive +
unlimited practice (signed cookie, no accounts). Unconfigured Stripe env
shows "coming soon" and the game works fully. Setup: `docs-premium-stripe.md`.
Env vars: `HIVE_GAME_SECRET` (required), `STRIPE_SECRET_KEY`,
`STRIPE_PRICE_ID` (optional).

## Ads (Google AdSense, code-ready)

House-promo slots (post-Q4 interstitial + results banner, never during a
timed question, hidden for premium) render AdSense units when
`NEXT_PUBLIC_ADSENSE_CLIENT_ID`, `NEXT_PUBLIC_ADSENSE_SLOT_RESULTS`, and
`NEXT_PUBLIC_ADSENSE_SLOT_INTERSTITIAL` are set; unconfigured slots keep
the house promo and `/ads.txt` 404s with an explanation. Setup:
`docs-adsense.md`.

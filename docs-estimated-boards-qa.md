# LLM-estimated boards — QA notes (Dec 28, 2026)

## What was added
24 boards / 168 prompts in `app/api/hive/estimated.ts`, after the 6 ProtoQA
boards → **30 boards total** (~a month before repeats). Boards interleave
four category batches so no day is single-topic:
food/home, animals/nature/weather/body, school/work/tech/travel,
holidays/clothing/sports/everyday life.

## How generated
Krillion-style precomputation inverted for consensus: an LLM estimated, per
prompt, the answer distribution a US audience would give — label, estimated
share (counts sum to 100), generous aliases. Constraints enforced:
top answer 30–65%, ≥5 clusters, descending shares, no
offensive/political/religious/brand-dependent prompts, no duplicates of the
42 ProtoQA prompts or each other. Validated by
`scripts/validate-boards.mjs` (24 boards, 209 unique prompts incl. ProtoQA —
one pre-existing ProtoQA duplicate, "pet in a cage", remains from Phase 1).

## Spot-check
All 168 prompt→top-answer pairs reviewed by eye. Tops look plausible
(banana/smoothie 45, coffee/mug 58, math/difficult subject 55, Friday 64,
sunscreen 64, zebra/stripes 56). Two cross-batch near-duplicates reworded
(junk drawer → desk drawer; charge overnight → plug in before bed).
A few thematic neighbors remain (movie popcorn appears in two prompts;
rainwear twice; Mother's Day flowers twice) — far apart in rotation.

## Known risks
- **Estimates can misrank the top answer** (e.g. mustard 32 vs ketchup 28
  on hot dogs is a coin flip). Mitigation: generous tiers — top = 50,
  next two = 34, rest = 18 — so a misranked #1/#2 costs 16 points, not 50.
- Shares are priors, not survey data; results copy now says "ranked by how
  common each answer is" instead of claiming published survey responses.
- US-centric assumptions baked in (ranch, cornhole, Thanksgiving).
- **Phase 2 fix:** collect real guesses per prompt, blend live distribution
  with these priors, re-rank as counts grow. Until then, treat percentages
  as estimates.

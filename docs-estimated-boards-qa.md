# Boards — QA notes (v3 difficulty pass, Dec 28, 2026)

## Why v3
Ryan's verdict on the previous set: questions way too basic, top answer too
easy to guess. The numbers backed him up — estimated boards had top shares
of 30–64% (mean 44.5%), ProtoQA boards front-loaded the rotation with
surveyed tops up to 87% (dog tricks, underwear 84, cake 75), and prompts
were bare categories ("Name a fruit you'd put in a smoothie" → banana 45).
With scoring tiers at 50/34/18, a gimme #1 makes most of the board free
points and the descent boring.

## What changed
Still **30 boards / 210 prompts**, same data format, scoring unchanged.
Composition is now **27 LLM-estimated boards (189 prompts) + 3 curated
ProtoQA boards (21 prompts)**, interleaved at rotation positions 7, 17, 27
instead of ProtoQA-first.

### Estimated boards: harder by construction
- **Specific scenario prompts**, not bare categories: a constraint or
  situation that splits the crowd ("Name something people do with a parking
  ticket", "Name a reason a suitcase zipper breaks").
- **Flatter distributions**: top share 18–38% enforced (actual 19–36%,
  mean 27.6%), and the #2 answer must be within 14 points of #1, so every
  prompt has at least one genuinely plausible rival.
- **6–8 clusters** per prompt (was ≥5, avg 5.35; now avg 7.0), shares sum
  to 100, descending.
- **Difficulty ramp inside every board**: Q1–2 medium, Q3–5 hard, Q6–7
  hardest, enforced as top share non-increasing Q1→Q7 (typical board:
  35 → 32 → 30 → 27 → 25 → 23 → 20).
- **Generous aliases**: ≥4 per prompt enforced (avg ~12) — synonyms and
  alternate phrasings; plurals/verb forms are handled by the matcher.
- Categories rotate within each board (food, home, work, travel, weather,
  animals, money, holidays, school, tech, outdoors…); no duplicate prompts,
  no offensive/political/brand-dependent prompts. Authored in three batches
  of 9 boards, each validated before assembly, then round-robin interleaved
  so similar themes stay far apart in the rotation.

### ProtoQA: curated, moved later, weakest replaced
The 42 surveyed prompts were cut to the 21 hardest/cleanest and regrouped
into 3 boards ordered by descending top share (ramps 38→23, 40→23, 40→19).
Dropped: nine gimmes with surveyed tops of 47–87%, the duplicated
"pet in a cage" prompt (it appeared on two boards), and prompts whose
visible answer clusters were offensive/incoherent (e.g. "somewhere that has
a pole" → street/strip club). Prompt text, labels, counts, and aliases of
the survivors are byte-identical to the published survey data — only
selection and grouping changed. The 3 freed board slots became estimated
boards (24 → 27), keeping the total at 30.

### Provenance stays honest
Estimated counts are LLM priors of what a US audience would say, **not**
survey data; ProtoQA counts are real surveyed responses (sums vary, game
normalizes). Headers in `estimated.ts` / `published.ts` say so, and the
results copy says "ranked by how common each answer is" rather than
claiming a survey for estimated boards.

## Before / after examples
| | Prompt | Distribution (top answers) |
|---|---|---|
| Before | Name a fruit you'd put in a smoothie | banana 45, strawberry 25, mango 12 |
| After | Name something that makes a smoothie too thick | frozen banana 30, too much ice 22, yogurt 18, nut butter 12 |
| Before | Name a breakfast food you eat with syrup | pancakes 55, waffles 25, french toast 12 |
| After | Name a breakfast that keeps you full | eggs and bacon 35, oatmeal 23, breakfast burrito 16 |
| Before | (ProtoQA Q1) Name an animal someone might teach to do tricks | dog 87, monkey 8 |
| After | (ProtoQA Q7) Name something people buy for a house, not an apartment | pool 19, pruner 19, car 11, chimney 11, dog 11 |
| After | Name something people do with a parking ticket | pay it 20, contest it 17, forget in glove box 15, ignore it 14 |
| After | Name a topping that divides pizza lovers | pineapple 35, anchovies 23, mushrooms 16, olives 11 |

## Validation
`node --experimental-strip-types scripts/validate-boards.mjs` enforces:
30 boards × 7, 210 unique prompts across both sources; estimated shares
sum 100, 6–8 clusters, top 18–38%, top–#2 gap ≤14, descending, ≥4 aliases
with no label/alias collisions, ramp non-increasing; ProtoQA descending,
top ≤45, ≥5 clusters, same ramp. Current output: estimated top 19–36
(mean 27.6), ProtoQA top 19–40 (mean 31.1), boards OK.
All 189 estimated prompt→top/#2 pairs were spot-checked by eye for a
plausible rival; a few theme repeats found that way (rain-ruins ×3,
houseplants ×5, farmers market ×3) were rewritten.

## Known risks
- **Estimates can misrank the top answer** — more likely now that tops are
  flatter (pay it 20 vs contest it 17 is a coin flip). Mitigation is the
  tier scoring: #1 = 50, next two = 34, rest = 18, so a misranked #1/#2
  costs 16 points, and with 6–8 clusters most reasonable guesses score.
- Flatter boards mean lower average scores and fewer perfect 350s. That is
  the point (harder game, real descent), but if completion/frustration
  data says otherwise, Q1–2 tops can be nudged back toward 38–42.
- US-centric assumptions baked in (cornhole, county fairs, Thanksgiving
  leftovers). Shares are priors, not survey data.
- **Phase 2 fix:** collect real guesses per prompt, blend the live
  distribution with these priors, re-rank as counts grow. Until then,
  treat percentages as estimates.

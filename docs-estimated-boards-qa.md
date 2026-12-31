# Boards — QA notes

## 100-board expansion (Dec 31, 2026)

Ryan reported repeats ("the hive mind is doing repeats. I want every
single day to be new material") and asked for that day's board to change
too. The pool grew from 30 boards / 210 prompts to **100 boards / 700
unique prompts**: 70 new LLM-estimated boards (490 prompts, generated in
7 themed batches, cross-checked for duplicate/near-duplicate prompts
against the existing 210 and each other — 12 near-duplicates replaced —
then interleaved across boards so no daily board is single-theme).

- New prompts: exactly 3 pop prompts per generated board
  (celebrities/sports/movies-TV/music/games/current-life), keeping the
  overall mix at ~43% pop (301/700), rest everyday/food/travel/work/
  school/tech/home. Evergreen, no politics.
- Difficulty unchanged: estimated top share 19-36% (mean 27.7), 6-8
  clusters summing to 100, top-vs-#2 gap <= 14, >= 4 aliases per prompt,
  top share non-increasing Q1->Q7 on every board. Distributions are
  LLM-estimated priors, not surveyed responses.
- Transition (`app/api/hive/modes.ts`): dates before Dec 31, 2026 keep
  the legacy 30-board mapping exactly (archive/duel history preserved,
  legacy boards frozen at indices 0-29). From Dec 31, 2026, 100-day
  seeded-permutation cycles anchored at Dec 31 serve every board exactly
  once per cycle — no repeat within 100 days. The first cycle serves the
  70 new boards first (Dec 31 itself is a new board, index 56, replacing
  the legacy board 26 midday), legacy boards last.
- Progress safety: a saved progress cookie whose boardIndex no longer
  matches the date's board is reset rather than graded against the new
  board, and guess POSTs must carry the current boardIndex (stale tabs
  get the "board changed" 409 with fresh state).

Validator: `100 boards (97 estimated + 3 ProtoQA), 700 unique prompts;
estimated top 19-36, mean 27.7; ProtoQA top 19-40, mean 31.1 — boards OK`.

## v4 pop-culture pass (Dec 28, 2026)

## Why v4
Ryan's verdict on v3: questions "a bit odd, not super easy" — he asked for
celebrities, sports, current events, etc. The count backed him up: only
**10 of 210 prompts (~5%)** were in the celebrity / sports / pop-culture
(movies, TV, music, games) / current-life (streaming, phones, social
media) categories — 9 estimated (group-chat arguments, movie sequels,
phone battery, skipped songs, old phones, earworms, junk email, tailgates,
wifi names) plus 1 ProtoQA ("sport that requires a lot of equipment").
The other 200 were everyday-life scenarios.

## What changed in v4
**81 estimated prompts replaced — exactly 3 per board** — targeting the
weakest/oddest everyday prompts (garden-hose kinks, snow globes, porch
swings, recipe cards, spelling bees…). The 9 already-on-topic estimated
prompts were kept, so the categories now total **91/210 (~43%)**,
clearing the ≥84 (40%) target. Even excluding the two most borderline
kept prompts (junk email, tailgate party) it is 89/210 (~42%).

| Category | Before (of 210) | After (of 210) |
|---|---|---|
| Sports | 2 (1 est. + 1 ProtoQA) | 23 |
| Celebrities | 0 | 17 |
| Movies / TV | 1 | 18 |
| Music | 2 | 9 |
| Games (video/party/game shows) | 0 | 6 |
| Current life (streaming/phones/social) | 5 | 18 |
| **Total on-topic** | **10 (~5%)** | **91 (~43%)** |
| Everyday/other | 200 | 119 |

Method, so difficulty is untouched:
- Each replacement **keeps its slot's exact top share** (verified: all 189
  slot tops identical to v3, so every board's Q1→Q7 ramp is unchanged) and
  reuses the set's existing share pattern for that top — 7 clusters,
  descending, sum 100, top–#2 gap ≤14 as before.
- Prompt strength was matched to the slot: high-top slots (32–35) got
  prompts with a plausible consensus leader (Taylor Swift, Home Alone,
  football crowds); low-top slots (20–23) got wide-open fields (celebrity
  chefs, movie endings, famous laughs). Runaway-leader phrasings were
  avoided or reworded (no "most famous athlete", no Monopoly-ruins-
  friendships, no Super Bowl party) so tops stay in the 19–38 band.
- **Evergreen only**: established stars/athletes, no politics/partisan
  prompts, nothing expiring in weeks — "current" means streaming habits,
  phones, group chats, autocorrect, not this week's news.
- Celebrity clusters carry first-name, last-name, full-name, and nickname
  aliases ("the rock", "queen bey", "king james"); 14 aliases per new
  prompt (set average now 13.0/prompt).
- No duplicate prompts vs the remaining estimated set or the 21 ProtoQA
  prompts (validator + an explicit cross-check). The 108 untouched
  estimated prompts are byte-identical to v3; ProtoQA untouched.
- Replacements were applied programmatically (Python: parse the JSON body
  of `estimated.ts`, swap 81 slots, re-emit with the file's exact 1-space
  indent, which round-trips byte-identical for untouched content).

### v4 examples
| Slot (top) | Prompt | Distribution |
|---|---|---|
| 00.2 (33) | Name a sport that's way harder than it looks on TV | golf 33, gymnastics 22, figure skating 17, tennis 12, ice hockey 8, baseball 5, surfing 3 |
| 00.6 (23) | Name a celebrity chef people actually cook from | Gordon Ramsay 23, Martha Stewart 19, Ina Garten 17, Ree Drummond 14, Bobby Flay 11, Guy Fieri 9, Jamie Oliver 7 |
| 00.7 (21) | Name something every streaming service does that annoys people | raises prices 21, removes favorite shows 18, adds ads 16, cancels shows early 14, password-sharing crackdown 12, autoplay previews 10, hard to cancel 9 |
| 01.3 (30) | Name an athlete even non-fans know | LeBron James 30, Michael Jordan 22, Tom Brady 18, Serena Williams 12, Tiger Woods 8, Simone Biles 6, Cristiano Ronaldo 4 |
| 08.1 (34) | Name a movie people watch every Christmas | Home Alone 34, Elf 24, Christmas Vacation 15, A Christmas Story 11, It's a Wonderful Life 7, Die Hard 5, The Grinch 4 |
| 20.1 (34) | Name a famous person known for giving away lots of money | MrBeast 34, Oprah Winfrey 24, Bill Gates 15, Dolly Parton 11, Taylor Swift 7, LeBron James 5, Warren Buffett 4 |
| 24.5 (26) | Name an athlete known for a signature celebration | Stephen Curry 26, Cristiano Ronaldo 20, LeBron James 17, Usain Bolt 15, Tiger Woods 11, Aaron Rodgers 7, Tim Tebow 4 |

Validation after v4 (unchanged validator):
`30 boards (27 estimated + 3 ProtoQA), 210 unique prompts; estimated top
19-36, mean 27.6; ProtoQA top 19-40, mean 31.1 — boards OK.`
Known v4 risk: celebrity/sports priors skew by age cohort (Mean Girls vs
Princess Bride quoting, MrBeast vs Oprah giving) — same misrank risk as
v3, same tier-scoring mitigation; real guess data (phase 2) is the fix.

---

# v3 difficulty pass (Dec 28, 2026) — history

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

// Validates all 100 boards: integrity + difficulty design (v4 kept every
// slot's top share while swapping in pop-culture prompts; the Dec 31, 2026
// expansion added 70 estimated boards under the same checks; category mix
// is documented in docs-estimated-boards-qa.md).
// Run: node --experimental-strip-types scripts/validate-boards.mjs
//
// Estimated boards (LLM priors): shares sum to 100, 6-8 clusters, top share
// 19-36% (flatter than the old 30-65%), top-vs-#2 gap <= 14 so a plausible
// rival always exists, descending shares, generous aliases (>=4/prompt, no
// label/alias collisions inside a prompt), and a difficulty ramp: top share
// non-increasing from Q1 to Q7.
// ProtoQA boards (surveyed counts, sums vary): descending counts, top count
// <= 45 (no gimmes), >=5 clusters, same ramp.
// Everywhere: 100 boards x 7 prompts, no duplicate prompts across sources.
// (boards.ts itself is not imported: its extensionless imports only resolve
// under Next/bundler resolution; composition is covered by tsc + build.)
import { estimatedBoards } from "../app/api/hive/estimated.ts";
import { publishedBoards } from "../app/api/hive/published.ts";

let failures = 0;
const fail = (msg) => { console.error(msg); failures++; };
const seen = new Map();

function checkBoard(board, kind, bi) {
  if (board.length !== 7) fail(`${kind} board ${bi}: ${board.length} prompts, want 7`);
  let prevTop = Infinity;
  board.forEach((q, qi) => {
    const key = q.prompt.toLowerCase().replace(/[?.\s]+$/, "");
    if (seen.has(key)) fail(`duplicate prompt: "${q.prompt}" (${seen.get(key)} + ${kind} ${bi})`);
    seen.set(key, `${kind} ${bi}`);
    const counts = q.responses.map((r) => r.count);
    const sum = counts.reduce((a, c) => a + c, 0);
    if (counts.some((c, i) => i > 0 && c > counts[i - 1]))
      fail(`"${q.prompt}": counts not descending (${counts.join(",")})`);
    if (counts[0] > prevTop)
      fail(`${kind} board ${bi} Q${qi + 1}: top ${counts[0]} breaks ramp (prev ${prevTop}) "${q.prompt}"`);
    prevTop = counts[0];
    const names = new Set();
    for (const r of q.responses) {
      for (const name of [r.label, ...r.aliases]) {
        const k = name.toLowerCase().trim();
        if (names.has(k)) fail(`"${q.prompt}": label/alias collision "${name}"`);
        names.add(k);
      }
    }
    if (kind === "estimated") {
      if (sum !== 100) fail(`"${q.prompt}": shares sum ${sum}, want 100`);
      if (q.responses.length < 6 || q.responses.length > 8)
        fail(`"${q.prompt}": ${q.responses.length} clusters, want 6-8`);
      if (counts[0] < 19 || counts[0] > 36)
        fail(`"${q.prompt}": top share ${counts[0]} outside 19-36`);
      if (counts[0] - counts[1] > 14)
        fail(`"${q.prompt}": top-#2 gap ${counts[0] - counts[1]} > 14 (no plausible rival)`);
      const aliasTotal = q.responses.reduce((a, r) => a + r.aliases.length, 0);
      if (aliasTotal < 4) fail(`"${q.prompt}": only ${aliasTotal} aliases, want >=4`);
    } else {
      if (q.responses.length < 5) fail(`"${q.prompt}": <5 survey clusters`);
      if (counts[0] > 45) fail(`"${q.prompt}": ProtoQA top ${counts[0]} > 45 (gimme)`);
      if (sum < 75 || sum > 105) fail(`"${q.prompt}": survey counts sum ${sum}, implausible`);
    }
  });
}

estimatedBoards.forEach((b, i) => checkBoard(b, "estimated", i));
publishedBoards.forEach((b, i) => checkBoard(b, "protoqa", i));
const totalBoards = estimatedBoards.length + publishedBoards.length;
if (totalBoards !== 100) fail(`estimated + protoqa = ${totalBoards} boards, want 100`);
if (estimatedBoards.length !== 97) fail(`estimated = ${estimatedBoards.length} boards, want 97`);

const stats = (boards) => {
  const tops = boards.flat().map((q) => q.responses[0].count);
  const mean = tops.reduce((a, c) => a + c, 0) / tops.length;
  return `top ${Math.min(...tops)}-${Math.max(...tops)}, mean ${mean.toFixed(1)}`;
};
console.log(
  `${totalBoards} boards (${estimatedBoards.length} estimated + ${publishedBoards.length} ProtoQA), ` +
  `${seen.size} unique prompts; estimated ${stats(estimatedBoards)}; ProtoQA ${stats(publishedBoards)}`
);
if (failures) { console.error(`${failures} failure(s)`); process.exit(1); }
console.log("boards OK");

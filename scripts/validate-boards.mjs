// Validates LLM-estimated boards + prompt uniqueness across all boards.
// Run: node --experimental-strip-types scripts/validate-boards.mjs
import { readFileSync } from "node:fs";
import { estimatedBoards } from "../app/api/hive/estimated.ts";

let failures = 0;
const seen = new Map();
const publishedSrc = readFileSync(new URL("../app/api/hive/published.ts", import.meta.url), "utf8");
for (const m of publishedSrc.matchAll(/"prompt": "([^"]+)"/g)) {
  seen.set(m[1].toLowerCase().replace(/[?.\s]+$/, ""), "protoqa");
}
estimatedBoards.forEach((board, bi) => {
  if (board.length !== 7) { console.error(`estimated board ${bi}: ${board.length} prompts, want 7`); failures++; }
  for (const q of board) {
    const key = q.prompt.toLowerCase().replace(/[?.\s]+$/, "");
    if (seen.has(key)) { console.error(`duplicate prompt: "${q.prompt}"`); failures++; }
    seen.set(key, bi);
    const counts = q.responses.map(r => r.count);
    const sum = counts.reduce((a, c) => a + c, 0);
    if (sum !== 100) { console.error(`"${q.prompt}": shares sum ${sum}, want 100`); failures++; }
    if (q.responses.length < 5) { console.error(`"${q.prompt}": <5 responses`); failures++; }
    if (counts[0] < 30 || counts[0] > 65) { console.error(`"${q.prompt}": top share ${counts[0]} outside 30-65`); failures++; }
    if (counts.some((c, i) => i > 0 && c > counts[i - 1])) { console.error(`"${q.prompt}": counts not descending`); failures++; }
  }
});
console.log(`${estimatedBoards.length} estimated boards, ${seen.size} unique prompts total (incl. ProtoQA)`);
if (failures) { console.error(`${failures} failure(s)`); process.exit(1); }
console.log("boards OK");

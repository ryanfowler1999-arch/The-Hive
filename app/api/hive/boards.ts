// All boards in rotation order (100 total since the Dec 31, 2026
// expansion). Indices 0..29 are the legacy pool in its exact pre-expansion
// order (27 LLM-estimated boards with the 3 curated ProtoQA survey boards
// interleaved at positions 7, 17, and 27, 1-based), so archive/duel dates
// before Dec 31, 2026 keep mapping to the boards they originally served.
// Indices 30..99 are the 70 new LLM-estimated boards added Dec 31, 2026
// after Ryan reported repeats and asked for new material every day; the
// date mapping in modes.ts serves those first, then the legacy pool, in
// 100-day no-repeat cycles. Every board ramps medium -> hardest across
// its seven questions. See docs-estimated-boards-qa.md.
import { publishedBoards } from "./published";
import { estimatedBoards } from "./estimated";

export type BoardData = {
  prompt: string;
  responses: { label: string; count: number; aliases: string[] }[];
}[];

export const allBoards: BoardData[] = [
  // Legacy pool (indices 0..29) — order frozen, do not reshuffle.
  ...estimatedBoards.slice(0, 6),
  publishedBoards[0] as BoardData,
  ...estimatedBoards.slice(6, 15),
  publishedBoards[1] as BoardData,
  ...estimatedBoards.slice(15, 24),
  publishedBoards[2] as BoardData,
  ...estimatedBoards.slice(24, 27),
  // Expansion boards (indices 30..99).
  ...estimatedBoards.slice(27),
];

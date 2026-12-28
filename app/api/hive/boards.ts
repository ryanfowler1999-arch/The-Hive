// All boards in rotation order (30 total). v3 difficulty pass: the 27
// LLM-estimated boards lead, and the 3 curated ProtoQA survey boards are
// interleaved at positions 7, 17, and 27 (1-based) instead of front-loading
// the rotation — the old ProtoQA-first order put the most basic prompts
// (surveyed top answers up to 87%) in the first week of dailies. Every board
// ramps medium -> hardest across its seven questions. See
// docs-estimated-boards-qa.md.
import { publishedBoards } from "./published";
import { estimatedBoards } from "./estimated";

export type BoardData = {
  prompt: string;
  responses: { label: string; count: number; aliases: string[] }[];
}[];

export const allBoards: BoardData[] = [
  ...estimatedBoards.slice(0, 6),
  publishedBoards[0] as BoardData,
  ...estimatedBoards.slice(6, 15),
  publishedBoards[1] as BoardData,
  ...estimatedBoards.slice(15, 24),
  publishedBoards[2] as BoardData,
  ...estimatedBoards.slice(24),
];

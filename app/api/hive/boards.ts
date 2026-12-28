// All boards in rotation order. The 6 ProtoQA survey boards stay first so
// near-term daily rotation is least disrupted; LLM-estimated boards follow.
import { publishedBoards } from "./published";
import { estimatedBoards } from "./estimated";

export type BoardData = {
  prompt: string;
  responses: { label: string; count: number; aliases: string[] }[];
}[];

export const allBoards: BoardData[] = [
  ...(publishedBoards as BoardData[]),
  ...estimatedBoards,
];

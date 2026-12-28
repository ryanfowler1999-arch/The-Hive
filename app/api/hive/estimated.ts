// LLM-estimated boards (Dec 28, 2026).
//
// Provenance: prompts and answer distributions below are LLM-generated
// estimates of what a US audience would most commonly say (Krillion-style
// precomputation, inverted for consensus), spot-checked by hand. Counts are
// estimated percentage shares out of 100, NOT surveyed responses. They are
// priors: Phase 2 replaces/blends them with real player guess data as it
// accumulates. See docs-estimated-boards-qa.md for generation + risks.
import type { BoardData } from "./boards";

export const estimatedBoards: BoardData[] = [];

"use client";

/**
 * Reverse Hive — the daily board turned upside down. The rarest listed
 * answer wins; the top consensus answer is nearly worthless. Unlimited
 * free boards (no Premium gate), results ad only while !premium, handled
 * inside MiniBoard. Scoring mirrors the server contract: rarest 50, next
 * rarest 34, other listed answers 18, top consensus 5, unlisted 0.
 */

import { MiniBoard, type Verdict } from "../mini-board";

function reverseVerdict(tier: number, points: number): Verdict {
  if (tier === 0) return { label: "Rarest Find", className: "hive-minded" };
  if (tier === 1) return { label: "Deep Cut", className: "common-thought" };
  if (tier === 2) {
    return points <= 5
      ? { label: "Too Obvious", className: "same-field" }
      : { label: "Off the Beaten Path", className: "same-field" };
  }
  return { label: "Not on the List", className: "wrong-hive" };
}

export default function ReversePage() {
  return (
    <MiniBoard
      mode="reverse"
      navCurrent="reverse"
      accentClass="mini-reverse"
      eyebrow="Reverse Hive · unlimited & free"
      title={
        <>
          Think <em>unlike</em>
          <br />
          the hive.
        </>
      }
      intro="Same seven questions, scoring flipped: the rarest answer wins. Only listed answers score — and the top consensus answer, the one everyone says, is worth almost nothing here."
      howTo={[
        "Seven questions, 20 seconds per guess, just like the Daily Hive.",
        "Guess a listed answer that almost nobody else said. The rarer it is, the more it scores.",
        "Only answers on the survey list score. An unlisted guess earns 0 — wild guesses don't pay.",
        "The top consensus answer earns only 5 points. Obvious is expensive in Reverse.",
        "Rarer answers also descend faster toward the queen: +3 / +2 / +1 depth, unlisted +0.",
        "Unlimited free boards — play as many Reverse Hives as you like, no Premium needed.",
      ]}
      scoringChips={[
        "Rarest · 50",
        "Next rarest · 34",
        "Other listed · 18",
        "Top answer · 5",
        "Unlisted · 0",
      ]}
      startLabel="Enter the Reverse Hive"
      questionLabel="Name a listed answer — the rarer, the better"
      inputPlaceholder="Type a rare-but-listed guess"
      verdictFor={reverseVerdict}
      tierGroupLabels={[
        "Rarest answer · 50 pts",
        "Next rarest · 34 pts",
        "The rest of the list · 18 pts (top answer 5)",
      ]}
      rankFor={(score, maxPoints) => {
        const ratio = maxPoints ? score / maxPoints : 0;
        if (ratio >= 0.72) return "Queen of the Fringe";
        if (ratio >= 0.5) return "Deep-Cut Bee";
        if (ratio >= 0.3) return "Off-Path Bee";
        return "Lone Bee";
      }}
      reviewNote={(tier, points) => {
        if (tier === 2 && points <= 5)
          return "That was the top consensus answer — in Reverse Hive it only earns 5.";
        if (tier === 3)
          return "Not on the survey list, so it scores 0. In Reverse, rare only counts if it's listed.";
        if (tier === 0) return "The single rarest listed answer. The queen approves of your weirdness.";
        return null;
      }}
      copyTitle="Reverse Hive"
      copyPath="/reverse"
      playAgainLabel="Play another Reverse board"
      loadErrorTitle="The Reverse Hive is unavailable"
      loadErrorBody="We couldn't open a Reverse board. Check your connection and try again — Reverse boards are unlimited, so there's always another one."
    />
  );
}

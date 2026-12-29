"use client";

/**
 * Duel — a friend finished a board and challenged you to the same seven
 * questions. The ?c= token carries only their score/depth (signed
 * server-side); the board itself is re-derived by the server. A duel
 * never consumes your Daily Hive. Results are head-to-head, with a copy
 * button and a rematch link minted from your finished duel run.
 */

import { useEffect, useState } from "react";
import { Share2, Swords } from "lucide-react";
import { HiveWorld } from "../hive-world";
import { MiniBoard, type MiniBoardState, type Verdict } from "../mini-board";
import { MiniFooter, MiniMasthead, useMotionPreference } from "../games-nav";
import { MAX_DEPTH } from "../api/hive/depth";

function duelVerdict(tier: number): Verdict {
  const verdicts: Verdict[] = [
    { label: "Hive-Minded", className: "hive-minded" },
    { label: "Common Thought", className: "common-thought" },
    { label: "In the Same Field", className: "same-field" },
    { label: "Wrong Hive", className: "wrong-hive" },
  ];
  return verdicts[tier] ?? verdicts[3];
}

function challengerName(board: MiniBoardState) {
  return board.duel?.name?.trim() || "Your challenger";
}

function formatDate(date: string) {
  const parsed = new Date(`${date}T12:00:00Z`);
  if (Number.isNaN(parsed.getTime())) return date;
  return new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "America/Chicago" }).format(parsed);
}

/** Head-to-head results block + copy + rematch, rendered inside the finale. */
function DuelResults({
  board,
  score,
  depth,
  token,
}: {
  board: MiniBoardState;
  score: number;
  depth: number;
  token: string;
}) {
  const [copied, setCopied] = useState(false);
  const [share, setShare] = useState("");
  const [name, setName] = useState("");
  const [rematchBusy, setRematchBusy] = useState(false);
  const [rematchLink, setRematchLink] = useState("");
  const [rematchCopied, setRematchCopied] = useState(false);
  const [rematchError, setRematchError] = useState("");

  const challenger = board.duel;
  if (!challenger) return null;
  const nameOfChallenger = challengerName(board);
  const youWin =
    score > challenger.score || (score === challenger.score && depth > challenger.depth);
  const draw = score === challenger.score && depth === challenger.depth;

  async function copyResult() {
    const cells = (board.results ?? [])
      .map(row => (row.tier === 0 ? "🟨" : row.points ? "🟧" : "⬛"))
      .join("");
    const verdict = draw
      ? "Dead heat"
      : youWin
        ? `I beat ${nameOfChallenger}`
        : `${nameOfChallenger} beat me`;
    const message =
      `🐝 The Hive Mind · Duel\n${cells}\n` +
      `Me ${score} (depth ${depth}) vs ${nameOfChallenger} ${challenger!.score} (depth ${challenger!.depth}) — ${verdict}!\n` +
      `${window.location.origin}/duel?c=${token}`;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setShare(message);
    }
  }

  async function createRematch() {
    setRematchBusy(true);
    setRematchError("");
    try {
      const response = await fetch("/api/hive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "createDuel",
          mode: "duel",
          token,
          date: board.date,
          ...(name.trim() ? { name: name.trim() } : {}),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Could not create a rematch link.");
      const link = data.duelPath
        ? new URL(data.duelPath, window.location.origin).href
        : `${window.location.origin}/duel?c=${data.duelToken}`;
      setRematchLink(link);
      try {
        await navigator.clipboard.writeText(link);
        setRematchCopied(true);
      } catch {
        setRematchCopied(false);
      }
    } catch (failure) {
      setRematchError(
        failure instanceof Error ? failure.message : "Could not create a rematch link.",
      );
    } finally {
      setRematchBusy(false);
    }
  }

  return (
    <div className="duel-results">
      <p className={`duel-winner${draw ? " draw" : youWin ? " you" : " them"}`} role="status">
        {draw
          ? "🤝 Dead heat — same score, same depth."
          : youWin
            ? `🏆 You beat ${nameOfChallenger}!`
            : `🐝 ${nameOfChallenger} takes this one.`}
      </p>
      <div className="duel-versus" aria-label="Head to head">
        <div className={`duel-side${youWin ? " winner" : ""}`}>
          <p className="duel-side-name">You</p>
          <p className="duel-side-score">{score}</p>
          <p className="duel-side-depth">
            depth {depth}/{MAX_DEPTH}
          </p>
        </div>
        <p className="duel-vs" aria-hidden>
          vs
        </p>
        <div className={`duel-side${!youWin && !draw ? " winner" : ""}`}>
          <p className="duel-side-name">{nameOfChallenger}</p>
          <p className="duel-side-score">{challenger.score}</p>
          <p className="duel-side-depth">
            depth {challenger.depth}/{MAX_DEPTH}
          </p>
        </div>
      </div>
      <div className="mini-actions">
        <button className="primary" onClick={() => void copyResult()}>
          <Share2 size={18} aria-hidden /> {copied ? "Copied!" : "Copy result"}
        </button>
        <a className="mini-secondary-link" href="/">
          Play today’s Daily Hive
        </a>
      </div>
      {share && (
        <textarea
          aria-label="Result to copy"
          value={share}
          readOnly
          onFocus={event => event.target.select()}
        />
      )}
      <div className="challenge-box">
        <p>
          <strong>Rematch?</strong> Send {nameOfChallenger} a challenge on this same board with
          your score to beat.
        </p>
        <div className="challenge-row">
          <label className="challenge-name">
            Your name <span>(optional)</span>
            <input
              value={name}
              onChange={event => setName(event.target.value)}
              maxLength={24}
              autoComplete="off"
              placeholder="e.g. Ryan"
            />
          </label>
          <button className="primary" disabled={rematchBusy} onClick={() => void createRematch()}>
            <Swords size={18} aria-hidden />{" "}
            {rematchBusy ? "Creating link…" : "Create rematch link"}
          </button>
        </div>
        {rematchLink && (
          <p className="challenge-link-row">
            <input
              aria-label="Rematch link"
              value={rematchLink}
              readOnly
              onFocus={event => event.target.select()}
            />
            <span role="status">{rematchCopied ? "Copied — send it to your challenger!" : "Copy this link and send it."}</span>
          </p>
        )}
        {rematchError && (
          <p className="error" role="alert">
            {rematchError}
          </p>
        )}
      </div>
    </div>
  );
}

export default function DuelPage() {
  const motion = useMotionPreference();
  const [token, setToken] = useState<string | null>(null);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    setToken(new URLSearchParams(window.location.search).get("c"));
    setChecked(true);
  }, []);

  if (checked && !token) {
    return (
      <main className={`shell mini-shell mini-duel${motion.reduced ? " reduced-motion" : ""}`}>
        <HiveWorld cameraDepth={0} depth={0} perfect={false} reduced={motion.reduced} transitionMs={1100} />
        <MiniMasthead
          current="duel"
          reduced={motion.reduced}
          lowPower={motion.lowPower}
          onToggleMotion={motion.toggle}
        />
        <section className="hero mini-hero">
          <p className="eyebrow">Hive Duel</p>
          <h1 className="mini-title">That duel link is missing its challenge</h1>
          <p className="intro">
            This page needs a challenge link from a friend — it looks like the link was cut
            short. Ask them to send it again, or jump into today’s board instead.
          </p>
          <div className="mini-actions">
            <a className="primary mini-link-button" href="/">
              Play the Daily Hive
            </a>
            <a className="mini-secondary-link" href="/reverse">
              Try Reverse Hive
            </a>
          </div>
        </section>
        <MiniFooter />
      </main>
    );
  }

  if (!token) {
    return (
      <main className={`shell mini-shell mini-duel${motion.reduced ? " reduced-motion" : ""}`}>
        <HiveWorld cameraDepth={0} depth={0} perfect={false} reduced={motion.reduced} transitionMs={1100} />
        <MiniMasthead
          current="duel"
          reduced={motion.reduced}
          lowPower={motion.lowPower}
          onToggleMotion={motion.toggle}
        />
        <section className="hero mini-hero" aria-busy="true">
          <p className="eyebrow">Hive Duel</p>
          <h1 className="mini-title">Opening the duel…</h1>
        </section>
        <MiniFooter />
      </main>
    );
  }

  return (
    <MiniBoard
      mode="duel"
      token={token}
      navCurrent="duel"
      accentClass="mini-duel"
      eyebrow="Hive Duel · same board, head to head"
      title={
        <>
          A duel in
          <br />
          <em>the hive.</em>
        </>
      }
      intro="Your challenger already played these exact seven questions. Think like the hive, descend toward the queen, and beat their score."
      howTo={[
        "Seven questions, 20 seconds per guess — the same board your challenger played.",
        "Guess what most people would say: top answer 50, next answers 34, other listed answers 18.",
        "Better guesses descend faster toward the queen: +3 / +2 / +1 depth, a miss +0.",
        "This duel doesn't use your Daily Hive — today's daily board stays untouched.",
      ]}
      scoringChips={["Top answer · 50", "Next answers · 34", "Other listed · 18", "Miss · 0"]}
      startLabel="Accept the duel"
      questionLabel="What would most people say?"
      verdictFor={duelVerdict}
      tierGroupLabels={["Hive-Minded", "Common Thought", "In the Same Field"]}
      rankFor={(score, maxPoints) => {
        const ratio = maxPoints ? score / maxPoints : 0;
        if (ratio >= 0.82) return "Queen Bee";
        if (ratio >= 0.62) return "Royal Advisor";
        if (ratio >= 0.4) return "Busy Bee";
        return "Lone Bee";
      }}
      landingExtra={board =>
        board.duel ? (
          <div className="duel-challenger" role="status">
            <p className="duel-challenger-name">
              <Swords size={18} aria-hidden /> {challengerName(board)} challenges you
            </p>
            <p className="duel-challenger-stats">
              They scored <strong>{board.duel.score}</strong> and reached depth{" "}
              <strong>
                {board.duel.depth}/{MAX_DEPTH}
              </strong>{" "}
              on the {formatDate(board.duel.date)} board. Beat that.
            </p>
            <p className="duel-note">
              This duel doesn’t use your Daily Hive — your daily board stays exactly as it is.
            </p>
          </div>
        ) : (
          <p className="duel-note">
            This duel doesn’t use your Daily Hive — your daily board stays exactly as it is.
          </p>
        )
      }
      resultsExtra={({ board, score, depth }) => (
        <DuelResults board={board} score={score} depth={depth} token={token} />
      )}
      showCopyScore={false}
      loadErrorTitle="That duel link didn't work"
      loadErrorBody="The challenge link may be expired, mistyped, or cut short when it was shared. Ask your friend to send a fresh one — or play today's Daily Hive while you wait."
    />
  );
}

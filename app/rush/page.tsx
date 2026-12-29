"use client";

/**
 * Pollen Rush — 60 seconds, as many prompts as you can answer. Each
 * answer is scored instantly by the server (tier points × streak
 * multiplier); the clock is the server's endsAt. Best score is kept in
 * localStorage ("hive-rush-best"). The results ad shows on the game-over
 * screen only, while !premium — never during the rush.
 */

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, Flame, Share2, Timer, Trophy } from "lucide-react";
import { HiveWorld } from "../hive-world";
import { AdSlot } from "../ads";
import { MiniFooter, MiniMasthead, useMotionPreference } from "../games-nav";

const RUSH_SECONDS = 60;
const BEST_KEY = "hive-rush-best";

type RushLast = {
  prompt: string;
  guess: string;
  matchedLabel: string | null;
  topLabel: string;
};

type RushState = {
  prompt: string | null;
  endsAt: number | null;
  serverNow: number;
  score: number;
  streak: number;
  bestStreak: number;
  correct: number;
  count: number;
  finished: boolean;
  premium: boolean;
  last: RushLast | null;
};

type RushVerdict = {
  tier: number;
  base: number;
  multiplier: number;
  earned: number;
  streak: number;
  last: RushLast | null;
  key: number;
};

const VERDICTS = [
  { label: "Hive-Minded!", className: "hive-minded" },
  { label: "Common Thought", className: "common-thought" },
  { label: "In the Same Field", className: "same-field" },
  { label: "Wrong Hive", className: "wrong-hive" },
];

export default function RushPage() {
  const motion = useMotionPreference();
  const reduced = motion.reduced;

  const [phase, setPhase] = useState<"loading" | "rules" | "playing" | "over">("loading");
  const [state, setState] = useState<RushState | null>(null);
  const [guess, setGuess] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [verdict, setVerdict] = useState<RushVerdict | null>(null);
  const [remaining, setRemaining] = useState(RUSH_SECONDS);
  const [clockOffset, setClockOffset] = useState(0);
  const [best, setBest] = useState<number | null>(null);
  const [newBest, setNewBest] = useState(false);
  const [copied, setCopied] = useState(false);
  const [share, setShare] = useState("");
  const pending = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLHeadingElement>(null);
  const finishedRef = useRef(false);

  const applyState = useCallback((data: RushState) => {
    setState(data);
    setClockOffset(data.serverNow - Date.now());
    if (data.endsAt) {
      setRemaining(Math.max(0, Math.ceil((data.endsAt - data.serverNow) / 1000)));
    }
  }, []);

  const finish = useCallback((data: RushState) => {
    applyState(data);
    setPhase("over");
    if (!finishedRef.current) {
      finishedRef.current = true;
      const previous = Number(window.localStorage.getItem(BEST_KEY) ?? NaN);
      if (!Number.isFinite(previous) || data.score > previous) {
        window.localStorage.setItem(BEST_KEY, String(data.score));
        setBest(data.score);
        setNewBest(Number.isFinite(previous) && data.score > previous);
      } else {
        setBest(previous);
        setNewBest(false);
      }
    }
  }, [applyState]);

  // On load: resume a live rush, show a just-finished one, else the rules.
  useEffect(() => {
    const stored = Number(window.localStorage.getItem(BEST_KEY) ?? NaN);
    if (Number.isFinite(stored)) setBest(stored);
    (async () => {
      try {
        const response = await fetch("/api/rush", { cache: "no-store" });
        const data = await response.json().catch(() => null);
        if (!response.ok || !data || typeof data.score !== "number") {
          setPhase("rules");
          return;
        }
        if (data.prompt && !data.finished && data.endsAt && data.endsAt > data.serverNow) {
          applyState(data);
          setPhase("playing");
        } else if (data.finished && data.count > 0) {
          finish(data);
        } else {
          applyState(data);
          setPhase("rules");
        }
      } catch {
        setPhase("rules");
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const start = useCallback(async () => {
    if (pending.current) return;
    pending.current = true;
    setBusy(true);
    setError("");
    setVerdict(null);
    setGuess("");
    setCopied(false);
    setShare("");
    setNewBest(false);
    finishedRef.current = false;
    try {
      const response = await fetch("/api/rush", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "start" }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Could not start the rush.");
      applyState(data);
      setRemaining(RUSH_SECONDS);
      setPhase("playing");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not start the rush.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }, [applyState]);

  const refreshFinished = useCallback(async () => {
    try {
      const response = await fetch("/api/rush", { cache: "no-store" });
      const data = await response.json().catch(() => null);
      if (response.ok && data && typeof data.score === "number") {
        if (data.finished) finish(data);
        else applyState(data);
      }
    } catch {
      // The countdown effect will retry on its next tick.
    }
  }, [applyState, finish]);

  // Countdown from the server's endsAt; at zero, fetch the final state.
  useEffect(() => {
    if (phase !== "playing" || !state?.endsAt) return;
    let fetched = false;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((state.endsAt! - Date.now() - clockOffset) / 1000));
      setRemaining(seconds);
      if (!seconds && !fetched && !pending.current) {
        fetched = true;
        void refreshFinished();
      }
    };
    const interval = window.setInterval(tick, 100);
    tick();
    return () => window.clearInterval(interval);
  }, [phase, state?.endsAt, clockOffset, refreshFinished]);

  useEffect(() => {
    if (phase === "playing" && !busy) input.current?.focus();
    if (phase === "over") summary.current?.focus();
  }, [phase, busy, state?.count]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const entry = guess.trim();
    if (!entry || pending.current || phase !== "playing" || !remaining) return;
    pending.current = true;
    setBusy(true);
    setError("");
    setGuess("");
    try {
      const response = await fetch("/api/rush", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "answer", guess: entry }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok && typeof data.score !== "number") {
        throw new Error(data.error || "Could not reach the hive.");
      }
      if (typeof data.tier === "number") {
        setVerdict({
          tier: data.tier,
          base: data.base ?? 0,
          multiplier: data.multiplier ?? 1,
          earned: data.earned ?? 0,
          streak: data.streak ?? 0,
          last: data.last ?? null,
          key: data.count ?? Date.now(),
        });
      }
      if (data.finished) finish(data);
      else applyState(data);
      if (data.error && !data.finished) setError(data.error);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not reach the hive.");
      setGuess(entry);
    } finally {
      pending.current = false;
      setBusy(false);
      input.current?.focus();
    }
  }

  async function copyScore() {
    if (!state) return;
    const message =
      `🐝 The Hive Mind · Pollen Rush\n` +
      `${state.score} points · ${state.correct}/${state.count} matched · best streak ${state.bestStreak}\n` +
      `${window.location.origin}/rush`;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setShare(message);
    }
  }

  const depth = Math.min(15, state?.count ?? 0);
  const verdictInfo = verdict ? VERDICTS[verdict.tier] ?? VERDICTS[3] : null;

  return (
    <main
      className={`shell mini-shell mini-rush${phase === "playing" ? " arcade" : ""}${reduced ? " reduced-motion" : ""}`}
    >
      <HiveWorld
        cameraDepth={phase === "rules" || phase === "loading" ? 0 : depth}
        depth={depth}
        perfect={false}
        reduced={reduced}
        transitionMs={700}
      />
      <MiniMasthead
        current="rush"
        reduced={reduced}
        lowPower={motion.lowPower}
        onToggleMotion={motion.toggle}
      />

      {phase === "loading" && (
        <section className="hero mini-hero" aria-busy="true">
          <p className="eyebrow">Pollen Rush · 60 seconds</p>
          <h1 className="mini-title">Opening the rush…</h1>
        </section>
      )}

      {phase === "rules" && (
        <section className="hero mini-hero">
          <p className="eyebrow">Pollen Rush · 60 seconds</p>
          <h1 className="mini-title">
            Grab the
            <br />
            <em>pollen. Fast.</em>
          </h1>
          <p className="intro">
            Sixty seconds, prompt after prompt. Type what most people would say, hit Enter, and
            keep moving — streaks multiply your points.
          </p>
          <div className="mini-howto">
            <h2 className="mini-howto-title">How to play</h2>
            <ul>
              <li>The clock starts the moment you press start — 60 seconds total.</li>
              <li>Answer each prompt with the most common answer and press Enter.</li>
              <li>Top answers score most; every matched answer builds your streak.</li>
              <li>Longer streaks multiply your points. A miss resets the streak.</li>
              <li>There&apos;s no penalty for a wrong guess except the seconds it took.</li>
            </ul>
            <p className="mini-scoring" aria-label="Scoring">
              <span className="mini-chip">Top answer · 50</span>
              <span className="mini-chip">Next answers · 34</span>
              <span className="mini-chip">Other listed · 18</span>
              <span className="mini-chip">Streak · multiplier</span>
            </p>
          </div>
          {best !== null && (
            <p className="rush-best" role="status">
              <Trophy size={16} aria-hidden /> Your best rush: <strong>{best}</strong> points
            </p>
          )}
          <button className="primary mini-start" disabled={busy} onClick={() => void start()}>
            {busy ? "Starting…" : "Start the 60-second rush"} <ArrowRight size={20} aria-hidden />
          </button>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </section>
      )}

      {phase === "playing" && state && (
        <section className="game rush-game">
          <div className="rush-hud" aria-label="Rush status">
            <p className="rush-hud-item">
              <span>Score</span> <strong>{state.score}</strong>
            </p>
            <p className="rush-hud-item">
              <span>
                <Flame size={14} aria-hidden /> Streak
              </span>{" "}
              <strong>{state.streak}</strong>
            </p>
            <p className="rush-hud-item">
              <span>Answered</span> <strong>{state.count}</strong>
            </p>
          </div>

          <div className={`rush-clock${remaining <= 10 ? " low" : ""}`}>
            <p className="rush-clock-label">
              <Timer size={16} aria-hidden /> <strong>{remaining}s</strong> left
            </p>
            <div
              className="rush-clock-bar"
              role="progressbar"
              aria-label="Seconds left"
              aria-valuemin={0}
              aria-valuemax={RUSH_SECONDS}
              aria-valuenow={remaining}
            >
              <span style={{ width: `${Math.min(100, (remaining / RUSH_SECONDS) * 100)}%` }} />
            </div>
          </div>

          <div className="rush-verdict-area" role="status" aria-live="polite">
            {verdict && verdictInfo && (
              <p key={verdict.key} className={`verdict rush-verdict ${verdictInfo.className}`}>
                {verdictInfo.label}
                {verdict.earned > 0 ? (
                  <span>
                    +{verdict.earned}
                    {verdict.multiplier > 1 ? ` (${verdict.base} × ${verdict.multiplier})` : ""}
                  </span>
                ) : (
                  <span>+0</span>
                )}
                {verdict.streak > 1 && (
                  <span className="rush-verdict-streak">
                    <Flame size={14} aria-hidden /> {verdict.streak} streak
                  </span>
                )}
                {verdict.last && verdict.tier === 3 && (
                  <span className="rush-verdict-top">
                    Top answer: {verdict.last.topLabel}
                  </span>
                )}
              </p>
            )}
          </div>

          <div className="playfield rush-playfield">
            <div className="panel prompt-panel">
              <p className="eyebrow">Prompt {state.count + 1}</p>
              <h2 id="rush-prompt">{state.prompt}</h2>
            </div>
            <form className="answer-dock" onSubmit={submit}>
              <label htmlFor="rush-guess">What would most people say? Enter to lock it in.</label>
              <input
                id="rush-guess"
                ref={input}
                aria-describedby="rush-prompt"
                value={guess}
                onChange={event => setGuess(event.target.value)}
                maxLength={60}
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                placeholder="Type fast, hit Enter"
                readOnly={busy || !remaining}
                required
              />
              <button className="primary" disabled={busy || !guess.trim() || !remaining}>
                {busy ? "Scoring…" : "Lock in"} <ArrowRight size={20} aria-hidden />
              </button>
            </form>
          </div>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </section>
      )}

      {phase === "over" && state && (
        <section className="game">
          <div className="panel finale rush-finale">
            <Trophy size={42} aria-hidden />
            <p className="eyebrow">Pollen Rush · time&apos;s up</p>
            <h2 ref={summary} tabIndex={-1}>
              {state.score} points
            </h2>
            {newBest && <p className="queen-note">🏆 New personal best!</p>}
            <div className="rush-stats">
              <p>
                <strong>{state.correct}</strong>
                <span>matched</span>
              </p>
              <p>
                <strong>{state.count}</strong>
                <span>answered</span>
              </p>
              <p>
                <strong>{state.bestStreak}</strong>
                <span>best streak</span>
              </p>
              <p>
                <strong>{best ?? state.score}</strong>
                <span>best score</span>
              </p>
            </div>
            {verdict && verdictInfo && verdict.last && (
              <p className="mini-review-note">
                Last prompt: {verdict.last.prompt} — you said{" "}
                <strong>{verdict.last.guess || "nothing"}</strong> ({verdictInfo.label}
                {verdict.earned > 0 ? `, +${verdict.earned}` : ""}).
              </p>
            )}
            <div className="mini-actions">
              <button className="primary" disabled={busy} onClick={() => void start()}>
                {busy ? "Starting…" : "Rush again"}
              </button>
              <button className="primary" onClick={() => void copyScore()}>
                <Share2 size={18} aria-hidden /> {copied ? "Copied!" : "Copy score"}
              </button>
              <a className="mini-secondary-link" href="/">
                Play the Daily Hive
              </a>
            </div>
            {share && (
              <textarea
                aria-label="Score to copy"
                value={share}
                readOnly
                onFocus={event => event.target.select()}
              />
            )}
            {error && (
              <p className="error" role="alert">
                {error}
              </p>
            )}
          </div>
          {!state.premium && <AdSlot slot="results" />}
        </section>
      )}

      <MiniFooter />
    </main>
  );
}

"use client";

/**
 * Shared 7-question board for the mini-games: Reverse Hive and Duel.
 *
 * Both modes speak the same /api/hive contract as the daily board
 * (start / guess / expire, 20s server deadline per question, verdict
 * review between chambers, full answer breakdown at the end, depth
 * descent through HiveWorld). The pages configure the copy, accent,
 * verdict labels and any extra landing/results content via props; all
 * game state, timing and fetching live here.
 *
 * Ads: results screen only, only while !board.premium — never during a
 * timed question, never in the review beat.
 */

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type FormEvent,
  type ReactNode,
} from "react";
import { ArrowRight, Check, Crown, Share2 } from "lucide-react";
import { HiveWorld, QueenBee, QueenBelowHint } from "./hive-world";
import { AdSlot } from "./ads";
import { MiniFooter, MiniMasthead, useMotionPreference, type GameKey } from "./games-nav";
import {
  DEPTH_STEPS,
  MAX_DEPTH,
  QUEEN_DEPTH,
  depthForTiers,
  depthStepForTier,
  depthStepLabel,
  locationForDepth,
  reachedQueen,
} from "./api/hive/depth";

export type MiniResult = {
  prompt: string;
  guess: string;
  points: number;
  matched: number;
  tier: number;
  choices: { label: string; pct: number | null; tier: number }[];
};

export type DuelChallenger = {
  name: string | null;
  date: string;
  score: number;
  depth: number;
  tiers: number[];
};

export type MiniBoardState = {
  mode: "reverse" | "duel";
  date: string;
  boardIndex: number;
  count: number;
  maxPoints: number;
  deadline: number | null;
  serverNow: number;
  premium: boolean;
  last: { guess: string; points: number } | null;
  tiers: number[];
  prompt: string | null;
  results: MiniResult[] | null;
  duel?: DuelChallenger | null;
};

export type Verdict = { label: string; className: string };

/** Comb cell colours by tier, shared with the daily board. */
const TIER_CLASSES = ["hive-minded", "common-thought", "same-field", "wrong-hive"];

export type MiniBoardProps = {
  mode: "reverse" | "duel";
  /** Duel challenge token (?c=…); required for mode "duel". */
  token?: string;
  /** Nav key to highlight; duel highlights nothing. */
  navCurrent: GameKey;
  /** Accent class from globals.css, e.g. "mini-reverse" / "mini-duel". */
  accentClass: string;
  eyebrow: string;
  title: ReactNode;
  intro: string;
  /** How-to bullet lines shown on the start screen. */
  howTo: string[];
  /** Scoring chips shown on the start screen, e.g. "Rarest · 50". */
  scoringChips?: string[];
  startLabel: string;
  /** Label above the answer input. */
  questionLabel: string;
  inputPlaceholder?: string;
  /** Verdict label/colour for a tier (+ points, for Reverse's 5-pt top answer). */
  verdictFor: (tier: number, points: number) => Verdict;
  /** Results breakdown group headings for tiers 0, 1, 2. */
  tierGroupLabels: [string, string, string];
  /** Rank title on the results screen. */
  rankFor: (score: number, maxPoints: number, depth: number) => string;
  /** Optional extra line in the verdict review (e.g. Reverse scoring notes). */
  reviewNote?: (tier: number, points: number) => string | null;
  /** Extra start-screen content (e.g. the duel challenger card). */
  landingExtra?: (board: MiniBoardState) => ReactNode;
  /** Extra results content, rendered in the finale panel (e.g. head-to-head). */
  resultsExtra?: (ctx: { board: MiniBoardState; score: number; depth: number }) => ReactNode;
  /** Show the built-in "Copy score" button. Duel supplies its own copy. */
  showCopyScore?: boolean;
  /** Copy-score heading, e.g. "Reverse Hive". */
  copyTitle?: string;
  /** Path used in the copied score text, e.g. "/reverse". */
  copyPath?: string;
  /** Play-again button label; omit to hide (duel uses rematch instead). */
  playAgainLabel?: string;
  /** Friendly copy when the board fails to load (e.g. a bad duel link). */
  loadErrorTitle?: string;
  loadErrorBody?: string;
};

export function MiniBoard(props: MiniBoardProps) {
  const { mode, token } = props;
  const motion = useMotionPreference();
  const reduced = motion.reduced;

  const [board, setBoard] = useState<MiniBoardState | null>(null);
  const [started, setStarted] = useState(false);
  const [review, setReview] = useState(false);
  const [guess, setGuess] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [loadFailed, setLoadFailed] = useState(false);
  const [remaining, setRemaining] = useState(20);
  const [clockOffset, setClockOffset] = useState(0);
  const [copied, setCopied] = useState(false);
  const [share, setShare] = useState("");
  const pending = useRef(false);
  const input = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLHeadingElement>(null);

  const applyState = useCallback((data: MiniBoardState) => {
    setBoard(data);
    setClockOffset(data.serverNow - Date.now());
    setRemaining(
      data.deadline ? Math.max(0, Math.ceil((data.deadline - data.serverNow) / 1000)) : 20,
    );
  }, []);

  const load = useCallback(
    async (fresh = false) => {
      try {
        const params = new URLSearchParams({ mode });
        if (mode === "duel" && token) params.set("token", token);
        if (fresh) params.set("new", "1");
        const response = await fetch(`/api/hive?${params}`, { cache: "no-store" });
        const data = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(data.error);
        applyState(data);
        setLoadFailed(false);
        setError("");
        // Resume sensibly: a live deadline, a pending review, or finished
        // results all skip the start screen; a fresh board shows it.
        if (data.results) {
          setStarted(true);
          setReview(false);
        } else if (data.deadline) {
          setStarted(true);
          setReview(false);
        } else if (data.count > 0 && data.last) {
          setStarted(true);
          setReview(true);
        } else {
          setStarted(false);
          setReview(false);
        }
        return data as MiniBoardState;
      } catch (failure) {
        setLoadFailed(true);
        setError(failure instanceof Error && failure.message ? failure.message : "");
        return null;
      }
    },
    [mode, token, applyState],
  );

  useEffect(() => {
    void load();
  }, [load]);

  const send = useCallback(
    async (action: "start" | "guess" | "expire", entry?: string, from?: MiniBoardState) => {
      const current = from ?? board;
      if (!current || pending.current) return;
      pending.current = true;
      setBusy(true);
      setError("");
      try {
        const response = await fetch("/api/hive", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode,
            ...(mode === "duel" ? { token } : {}),
            date: current.date,
            boardIndex: current.boardIndex,
            index: current.count,
            action,
            guess: entry,
          }),
        });
        const data = await response.json().catch(() => ({}));
        if (!response.ok && response.status !== 409) {
          throw new Error(data.error || "Could not reach the hive.");
        }
        if (data && typeof data.count === "number") {
          applyState(data);
          if (action === "start" && response.ok) setReview(false);
          if (data.count > current.count) {
            setReview(true);
            setGuess("");
          }
        }
        if (data?.error) setError(data.error);
      } catch (failure) {
        setError(failure instanceof Error ? failure.message : "Could not reach the hive.");
      } finally {
        pending.current = false;
        setBusy(false);
      }
    },
    [board, mode, token, applyState],
  );

  // 20s countdown from the server deadline; expire exactly once at zero.
  useEffect(() => {
    if (!board?.deadline || review) return;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((board.deadline! - Date.now() - clockOffset) / 1000));
      setRemaining(seconds);
      if (!seconds && !pending.current && !error) void send("expire");
    };
    const interval = window.setInterval(tick, 150);
    tick();
    return () => window.clearInterval(interval);
    // send is stable enough via board identity; re-arming per board is intended.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [board, clockOffset, error, review]);

  const results = review ? null : board?.results ?? null;
  const depth = depthForTiers(board?.tiers ?? []);
  const queenReached = reachedQueen(depth);
  const score = results?.reduce((total, row) => total + row.points, 0) ?? 0;
  const maximum = board?.maxPoints ?? 0;
  const perfect = Boolean(results && maximum > 0 && score >= maximum);
  const lastTier = board?.count ? board.tiers[board.count - 1] ?? 3 : null;
  const lastVerdict =
    lastTier !== null ? props.verdictFor(lastTier, board?.last?.points ?? 0) : null;

  // Hold the camera at the previous depth during the verdict review so the
  // descent happens as the next question opens (same beat as the daily).
  const cameraDepth =
    started && review && lastTier !== null ? depth - depthStepForTier(lastTier) : started ? depth : 0;

  useEffect(() => {
    if (!started || busy) return;
    if (results || review) summary.current?.focus();
    else if (board?.deadline) input.current?.focus();
  }, [started, busy, results, review, board?.deadline, board?.count]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!guess.trim() || !remaining || pending.current) return;
    void send("guess", guess);
  }

  async function begin() {
    if (!board) return;
    setStarted(true);
    if (!board.deadline && !board.results) void send("start");
  }

  async function playAgain() {
    setCopied(false);
    setShare("");
    const fresh = await load(true);
    if (fresh && !fresh.results) {
      setStarted(true);
      setReview(false);
      if (!fresh.deadline) void send("start", undefined, fresh);
    }
  }

  async function copyScore() {
    if (!results || !board) return;
    const cells = results
      .map(row => (row.tier === 0 ? "🟨" : row.points ? "🟧" : "⬛"))
      .join("");
    const message =
      `🐝 The Hive Mind · ${props.copyTitle ?? "Mini Hive"}\n${cells}\n` +
      `${score}/${maximum} · depth ${depth}/${MAX_DEPTH}\n${window.location.origin}${props.copyPath ?? ""}`;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setShare(message);
    }
  }

  const shellClass =
    `shell mini-shell ${props.accentClass}` +
    `${started && board && !results ? " arcade" : ""}` +
    `${started && queenReached ? " queen-chamber" : ""}` +
    `${reduced ? " reduced-motion" : ""}`;

  return (
    <main className={shellClass} style={{ "--depth": cameraDepth } as CSSProperties}>
      <HiveWorld
        cameraDepth={cameraDepth}
        depth={depth}
        perfect={perfect}
        reduced={reduced}
        transitionMs={results ? 1900 : 1100}
      />
      {results && !queenReached && <QueenBelowHint />}
      <MiniMasthead
        current={props.navCurrent}
        reduced={reduced}
        lowPower={motion.lowPower}
        onToggleMotion={motion.toggle}
      />

      {!board && !loadFailed && (
        <section className="hero mini-hero" aria-busy="true">
          <p className="eyebrow">{props.eyebrow}</p>
          <h1 className="mini-title">{props.title}</h1>
          <p className="intro">Opening the hive…</p>
        </section>
      )}

      {loadFailed && (
        <section className="hero mini-hero">
          <p className="eyebrow">{props.eyebrow}</p>
          <h1 className="mini-title">{props.loadErrorTitle ?? "The hive is unavailable"}</h1>
          <p className="intro">
            {props.loadErrorBody ??
              "We couldn't open this board. Check your connection and try again."}
          </p>
          {error && (
            <p className="mini-load-detail" role="alert">
              {error}
            </p>
          )}
          <div className="mini-actions">
            <button className="primary" onClick={() => void load()}>
              Try again
            </button>
            <a className="mini-secondary-link" href="/">
              Play the Daily Hive
            </a>
          </div>
        </section>
      )}

      {board && !started && (
        <section className="hero mini-hero">
          <p className="eyebrow">{props.eyebrow}</p>
          <h1 className="mini-title">{props.title}</h1>
          <p className="intro">{props.intro}</p>
          {props.landingExtra?.(board)}
          <div className="mini-howto">
            <h2 className="mini-howto-title">How to play</h2>
            <ul>
              {props.howTo.map(line => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            {props.scoringChips && (
              <p className="mini-scoring" aria-label="Scoring">
                {props.scoringChips.map(chip => (
                  <span key={chip} className="mini-chip">
                    {chip}
                  </span>
                ))}
              </p>
            )}
          </div>
          <button className="primary mini-start" disabled={busy} onClick={() => void begin()}>
            {board.count ? "Continue" : props.startLabel} <ArrowRight size={20} aria-hidden />
          </button>
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </section>
      )}

      {board && started && (
        <section className="game">
          <div className="flight-hud">
            <p className="eyebrow">
              {locationForDepth(depth)} / Chamber{" "}
              {Math.min(board.count + (review || results ? 0 : 1), 7)} of 7
            </p>
            <p className="depth-readout">
              <span>Hive depth</span> <strong>{Math.round((depth / MAX_DEPTH) * 100)}%</strong>
            </p>
          </div>
          <ol className="comb" aria-label="Honeycomb progress">
            {Array.from({ length: 7 }, (_, index) => (
              <li
                key={index}
                className={
                  index < board.count
                    ? `filled ${TIER_CLASSES[board.tiers[index]] ?? TIER_CLASSES[3]}`
                    : index === board.count
                      ? "active"
                      : ""
                }
                aria-label={`Chamber ${index + 1}${index < board.count ? ", locked" : ""}`}
                aria-current={index === board.count ? "step" : undefined}
              >
                {index === 6 ? (
                  <Crown size={20} aria-hidden />
                ) : index < board.count ? (
                  <Check size={18} aria-hidden />
                ) : (
                  index + 1
                )}
              </li>
            ))}
          </ol>

          {error && !results && (
            <p className="error" role="alert">
              {error}
            </p>
          )}

          {review && lastVerdict && lastTier !== null ? (
            <div className="panel finale round-review">
              <p className="eyebrow">Chamber {board.count} of 7</p>
              <h2 ref={summary} tabIndex={-1} className={lastVerdict.className}>
                {board.last?.guess ? lastVerdict.label : "Time’s up"}
              </h2>
              {board.last?.guess && (
                <p>
                  Your guess <strong>{board.last.guess}</strong>
                </p>
              )}
              <p>
                <strong>+{board.last?.points ?? 0}</strong> honey points ·{" "}
                <strong>{depthStepLabel(DEPTH_STEPS[lastTier] ?? 0)}</strong>
                {(DEPTH_STEPS[lastTier] ?? 0) > 0 ? " toward the queen" : ""}
              </p>
              {props.reviewNote?.(lastTier, board.last?.points ?? 0) && (
                <p className="mini-review-note">
                  {props.reviewNote(lastTier, board.last?.points ?? 0)}
                </p>
              )}
              {queenReached && (
                <p className="queen-note">👑 You’ve reached the Queen’s Chamber — she’s waiting below.</p>
              )}
              <button
                className="primary"
                disabled={busy}
                onClick={() => (board.results ? setReview(false) : void send("start"))}
              >
                {board.results ? "See full results" : "Start next question"}
              </button>
            </div>
          ) : !results && board.deadline ? (
            <div className="playfield">
              <div className="panel prompt-panel">
                <p className="eyebrow">Chamber {board.count + 1} of 7</p>
                <h2 id="mini-prompt">{board.prompt}</h2>
                <p className="round-clock">
                  Time left <strong>{remaining}s</strong>
                </p>
                <div
                  className={`mini-timer${remaining <= 5 ? " low" : ""}`}
                  role="progressbar"
                  aria-label="Time left"
                  aria-valuemin={0}
                  aria-valuemax={20}
                  aria-valuenow={remaining}
                >
                  <span style={{ width: `${(remaining / 20) * 100}%` }} />
                </div>
              </div>
              <form className="answer-dock" onSubmit={submit}>
                <label htmlFor="mini-guess">{props.questionLabel}</label>
                <input
                  id="mini-guess"
                  ref={input}
                  aria-describedby="mini-prompt"
                  value={guess}
                  onChange={event => setGuess(event.target.value)}
                  maxLength={60}
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                  placeholder={props.inputPlaceholder ?? "Type your guess"}
                  readOnly={busy}
                  required
                />
                <button
                  className="primary"
                  disabled={busy || !guess.trim() || !remaining}
                >
                  {busy
                    ? "Locking guess…"
                    : board.count === 6
                      ? "Lock guess and reveal"
                      : "Lock in guess"}{" "}
                  <ArrowRight size={20} aria-hidden />
                </button>
                {error && !remaining && (
                  <button type="button" onClick={() => void send("expire")}>
                    Retry timeout
                  </button>
                )}
              </form>
            </div>
          ) : results ? (
            <>
              <div
                className={`panel finale${queenReached ? " queen-reached" : ""}${perfect ? " queen-perfect" : ""}`}
              >
                {queenReached ? (
                  <div className="queen-audience">
                    <QueenBee state={perfect ? "perfect" : "revealed"} />
                  </div>
                ) : (
                  <Crown size={42} aria-hidden />
                )}
                <p className="eyebrow">
                  {perfect
                    ? "👑 A perfect audience"
                    : queenReached
                      ? "👑 You reached the Queen’s Chamber"
                      : `The queen remains ${QUEEN_DEPTH - depth} depth away`}
                </p>
                <h2 ref={summary} tabIndex={-1}>
                  {props.rankFor(score, maximum, depth)}
                </h2>
                <p>
                  <strong>
                    {score} / {maximum}
                  </strong>{" "}
                  honey points · depth <strong>{depth}</strong>
                </p>
                {props.resultsExtra?.({ board, score, depth })}
                <div className="mini-actions">
                  {props.showCopyScore !== false && (
                    <button className="primary" onClick={() => void copyScore()}>
                      <Share2 size={18} aria-hidden /> {copied ? "Copied!" : "Copy score"}
                    </button>
                  )}
                  {props.playAgainLabel && (
                    <button className="primary" disabled={busy} onClick={() => void playAgain()}>
                      {props.playAgainLabel}
                    </button>
                  )}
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
              {!board.premium && <AdSlot slot="results" />}
              {results.map((row, index) => {
                const rowVerdict = props.verdictFor(row.tier, row.points);
                return (
                  <article className="panel breakdown" key={`${row.prompt}-${index}`}>
                    <p className="eyebrow">Chamber {index + 1}</p>
                    <h3>{row.prompt}</h3>
                    <p className="your-guess">
                      Your guess <strong>{row.guess || "Timed out"}</strong> ·{" "}
                      <span className={rowVerdict.className}>{rowVerdict.label}</span> · +
                      {row.points}
                    </p>
                    {props.tierGroupLabels.map((groupLabel, tier) => {
                      const choices = row.choices.filter(choice => choice.tier === tier);
                      if (!choices.length) return null;
                      return (
                        <section className="answer-tier" key={groupLabel}>
                          <h4 className={TIER_CLASSES[tier]}>{groupLabel}</h4>
                          <ul>
                            {choices.map(choice => {
                              const matched = row.choices[row.matched] === choice;
                              return (
                                <li key={choice.label} className={matched ? "matched" : ""}>
                                  <div>
                                    <span>
                                      {choice.label}
                                      {matched && " ✓"}
                                    </span>
                                    <strong>{choice.pct === null ? "" : `${choice.pct}%`}</strong>
                                  </div>
                                  {choice.pct !== null && (
                                    <div className="track" aria-hidden>
                                      <span style={{ width: `${choice.pct}%` }} />
                                    </div>
                                  )}
                                </li>
                              );
                            })}
                          </ul>
                        </section>
                      );
                    })}
                  </article>
                );
              })}
            </>
          ) : (
            <button className="primary" disabled={busy} onClick={() => void send("start")}>
              Start question
            </button>
          )}
        </section>
      )}

      <MiniFooter />
    </main>
  );
}

"use client";

import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from "react";
import { ArrowLeftRight, ArrowRight, Check, Crown, Hexagon, Share2, Swords, Zap } from "lucide-react";
import { HiveWorld, QueenBee, QueenBelowHint } from "./hive-world";
import { GamesNav } from "./games-nav";
import { AdSlot } from "./ads"; // Hive ads (Build D) — see app/ads.tsx
import { premiumEnabled } from "./premium-config";
import {
  DEPTH_STEPS,
  MAX_DEPTH,
  QUEEN_DEPTH,
  depthForTiers,
  depthStepLabel,
  locationForDepth,
  reachedQueen,
} from "./api/hive/depth";

type Result = {
  prompt: string;
  guess: string;
  points: number;
  matched: number;
  tier: number;
  choices: { label: string; pct: number | null; tier: number }[];
};
type Board = {
  mode: "daily" | "archive" | "practice";
  premium: boolean;
  checkoutAvailable: boolean;
  date: string;
  boardIndex: number;
  resetsAt: number;
  count: number;
  maxPoints: number;
  deadline: number | null;
  serverNow: number;
  last: { guess: string; points: number } | null;
  tiers: number[];
  prompt: string | null;
  results: Result[] | null;
};

// Depth steps come from app/api/hive/depth.ts: +3 / +2 / +1 / 0.
// A wrong answer holds still — depth never goes backwards.
const verdicts = [
  { label: "Hive-Minded", step: DEPTH_STEPS[0], className: "hive-minded" },
  { label: "Common Thought", step: DEPTH_STEPS[1], className: "common-thought" },
  { label: "In the Same Field", step: DEPTH_STEPS[2], className: "same-field" },
  { label: "Wrong Hive", step: DEPTH_STEPS[3], className: "wrong-hive" },
];

function verdict(tier: number) {
  return verdicts[tier] ?? verdicts[3];
}

// ===== Hive ads (Build D: AdSense) — integration note =====================
// HouseAd keeps its name/signature so the call sites below are untouched:
// interstitial = post-Q4 review only, dismissible via adDismissed; results
// = results screen only; both already gated on !board.premium, so premium
// never mounts an ad (or the AdSense script) and no ad ever shows during a
// timed question. AdSlot renders a Google AdSense unit when configured via
// NEXT_PUBLIC_ADSENSE_* env vars, else the original house promo. All ad
// logic lives in app/ads.tsx + app/ads-config.ts; setup in docs-adsense.md.
function HouseAd({ slot }: { slot: "results" | "interstitial" }) {
  return <AdSlot slot={slot} />;
}
// ===== end Hive ads (Build D) ==============================================

function spellingSuggestion(guess: string) {
  // Shared vocabulary, independent of the current question or its scoring.
  const words = "apple apricot avocado banana bicycle blueberry broccoli burger cabbage carrot celery cherry chocolate cinnamon cucumber doughnut fries grapefruit hockey ketchup lemonade lettuce mango monopoly nectarine oatmeal orange pancake peach peanut pear pineapple potato raspberry sandwich spinach strawberry tomato vanilla volleyball watermelon yogurt zucchini".split(" ");
  const value = guess.trim().toLowerCase();
  if (value.length < 4 || words.includes(value)) return null;
  const nearby = words.filter(word => {
    if (Math.abs(word.length - value.length) > 1) return false;
    const shorter = word.length < value.length ? word : value;
    const longer = word.length < value.length ? value : word;
    const first = [...shorter].findIndex((char, index) => char !== longer[index]);
    if (first < 0) return longer.length > shorter.length;
    if (longer.length > shorter.length) return shorter.slice(first) === longer.slice(first + 1);
    return shorter.slice(first + 1) === longer.slice(first + 1)
      || shorter[first] === longer[first + 1] && shorter[first + 1] === longer[first]
        && shorter.slice(first + 2) === longer.slice(first + 2);
  });
  return nearby.length === 1 ? nearby[0] : null;
}


function Particles({ depth, reduced }: { depth: number; reduced: boolean }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const depthRef = useRef(depth);
  depthRef.current = depth;
  useEffect(() => {
    if (reduced) return;
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext("2d");
    if (!ctx) return;
    let raf = 0, w = 0, h = 0, running = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight;
      el.width = w * dpr; el.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);
    const motes = Array.from({ length: 42 }, () => ({
      x: Math.random(), y: Math.random(),
      r: .8 + Math.random() * 2.2, phase: Math.random() * Math.PI * 2,
      speed: .008 + Math.random() * .02,
    }));
    let last = performance.now();
    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min(50, now - last); last = now;
      const t = Math.min(1, depthRef.current / MAX_DEPTH); // 0 entrance -> 1 deepest
      ctx.clearRect(0, 0, w, h);
      const visible = Math.round(motes.length * (1 - t * .55)); // sparser deep
      for (let i = 0; i < visible; i++) {
        const m = motes[i];
        m.y -= m.speed * dt / 1000 * (1 - t * .4);
        m.x += Math.sin(now / 1600 + m.phase) * .00012 * dt / 16;
        if (m.y < -.02) { m.y = 1.02; m.x = Math.random(); }
        if (m.x < -.02) m.x = 1.02; if (m.x > 1.02) m.x = -.02;
        const radius = m.r * (1 - t * .35);
        // pollen gold near entrance -> glowing amber specks deep
        const glow = t > .45;
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, radius, 0, Math.PI * 2);
        ctx.fillStyle = glow
          ? `rgba(255, ${170 + Math.round(40 * Math.sin(now / 500 + m.phase))}, 60, ${.55 + .35 * Math.sin(now / 700 + m.phase)})`
          : `rgba(255, 226, 160, ${.28 + .18 * Math.sin(now / 900 + m.phase)})`;
        if (glow) { ctx.shadowColor = "rgba(255,170,50,.9)"; ctx.shadowBlur = 8; }
        else ctx.shadowBlur = 0;
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    const onVis = () => {
      if (document.hidden) { running = false; cancelAnimationFrame(raf); }
      else if (!running) { running = true; last = performance.now(); raf = requestAnimationFrame(frame); }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      running = false; cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, [reduced]);
  if (reduced) return null;
  return <canvas ref={canvas} className="hive-particles" aria-hidden="true" />;
}

const beeLines = ["Bzz. Think like the hive!", "Waggle waggle. You got this.", "The queen believes in you. Probably.", "Pollen's great this time of year."];
function BeeBuddy({ reduced }: { reduced: boolean }) {
  const [buzz, setBuzz] = useState(0);
  const [line, setLine] = useState(-1);
  useEffect(() => {
    if (!buzz) return;
    const timer = window.setTimeout(() => { setBuzz(0); setLine(-1); }, 2200);
    return () => window.clearTimeout(timer);
  }, [buzz]);
  return (
    <div className="bee-buddy-wrap">
      {line >= 0 && <p className="bee-speech" role="status">{beeLines[line]}</p>}
      <button type="button" className={`bee-buddy ${buzz && !reduced ? "buzzing" : ""}`} aria-label="Say hi to the bee"
        onClick={() => { setBuzz(b => b + 1); setLine(l => (l + 1) % beeLines.length); }}>
        <svg viewBox="0 0 64 64" aria-hidden="true">
          <ellipse cx="24" cy="18" rx="13" ry="8" fill="#fff7e0" opacity=".85" transform="rotate(-24 24 18)" />
          <ellipse cx="42" cy="16" rx="11" ry="7" fill="#fff7e0" opacity=".7" transform="rotate(20 42 16)" />
          <ellipse cx="32" cy="38" rx="19" ry="16" fill="#ffc355" />
          <path d="M24 24 q-3 14 0 28" stroke="#2c1a0d" strokeWidth="6" fill="none" />
          <path d="M36 23 q-3 15 0 30" stroke="#2c1a0d" strokeWidth="6" fill="none" />
          <circle cx="47" cy="34" r="2.4" fill="#2c1a0d" />
          <path d="M45 41 q3 3 6 1" stroke="#2c1a0d" strokeWidth="2" fill="none" strokeLinecap="round" />
          <path d="M13 38 l-7 3 7 3z" fill="#2c1a0d" />
        </svg>
      </button>
    </div>
  );
}

export default function Home() {
  const [board, setBoard] = useState<Board | null>(null);
  const [playing, setPlaying] = useState(false);
  const [review, setReview] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [remaining, setRemaining] = useState(20);
  const [clockOffset, setClockOffset] = useState(0);
  const pending = useRef(false);
  const [guess, setGuess] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [share, setShare] = useState("");
  const [copied, setCopied] = useState(false);
  const [challengeName, setChallengeName] = useState("");
  const [challengeBusy, setChallengeBusy] = useState(false);
  const [challengeLink, setChallengeLink] = useState("");
  const [challengeCopied, setChallengeCopied] = useState(false);
  const [challengeError, setChallengeError] = useState("");
  const [mode, setMode] = useState<"daily" | "archive" | "practice">("daily");
  const [archiveDate, setArchiveDate] = useState("");
  const [adDismissed, setAdDismissed] = useState(false);
  const [checkoutBusy, setCheckoutBusy] = useState(false);
  const [premiumNotice, setPremiumNotice] = useState("");
  const [lowPower, setLowPower] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);
  const [travelling, setTravelling] = useState(false);
  // Where the world camera points. Held at the previous depth while a verdict
  // is reviewed, then released so the travel happens during the between-
  // prompt beat. Depth only ever grows, so the camera only ever descends —
  // or holds still after a wrong answer. Results stay at the final depth.
  const [cameraDepth, setCameraDepth] = useState(0);
  const travelTimer = useRef<number | null>(null);
  const reducedMotion = lowPower || systemReduced;
  const input = useRef<HTMLInputElement>(null);
  const summary = useRef<HTMLHeadingElement>(null);

  async function loadBoard(nextMode: "daily" | "archive" | "practice" = mode, date?: string, fresh = false) {
    try {
      const params = new URLSearchParams({ mode: nextMode });
      if (nextMode === "archive" && date) params.set("date", date);
      if (fresh) params.set("new", "1");
      const response = await fetch(`/api/hive?${params}`, { cache: "no-store" });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setBoard(data);
      setMode(data.mode);
      setClockOffset(data.serverNow - Date.now());
      setReview(Boolean(data.last && !data.deadline && !data.results));
      setError("");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "The hive is unavailable. Try again.");
    }
  }

  useEffect(() => {
    setLowPower(window.localStorage.getItem("hive-low-power") === "1");
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSystemReduced(mq.matches);
    const onMq = (event: MediaQueryListEvent) => setSystemReduced(event.matches);
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  useEffect(() => {
    const premium = new URLSearchParams(window.location.search).get("premium");
    if (premium === "active") setPremiumNotice("👑 Premium active — ads off, archive and unlimited practice unlocked.");
    else if (premium === "cancelled") setPremiumNotice("Checkout cancelled — no charge made.");
    else if (premium === "failed") setPremiumNotice("We couldn't verify that payment. If you were charged, keep your Stripe receipt and contact us.");
    void loadBoard("daily");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!board || board.mode !== "daily") return;
    const remaining = board.resetsAt - Date.now();
    const refresh = () => {
      setPlaying(false);
      setGuess("");
      setShare("");
      setCopied(false);
      setChallengeLink("");
      setChallengeCopied(false);
      setChallengeError("");
      void loadBoard();
    };
    const timer = window.setTimeout(refresh, remaining > 0 ? remaining + 100 : 1000);
    const onFocus = () => { if (Date.now() >= board.resetsAt) refresh(); };
    // Mobile tab returns fire visibilitychange, not always focus; without
    // this a tab left open overnight can keep showing yesterday's board.
    const onVisible = () => { if (document.visibilityState === "visible") onFocus(); };
    window.addEventListener("focus", onFocus);
    document.addEventListener("visibilitychange", onVisible);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", onFocus);
      document.removeEventListener("visibilitychange", onVisible);
    };
  }, [board]);

  useEffect(() => {
    if (playing && !busy) {
      if (board?.results) summary.current?.focus();
      else if (review) summary.current?.focus();
      else if (!suggestion) input.current?.focus();
    }
  }, [playing, busy, board, review, suggestion]);

  async function send(action: "start" | "guess" | "expire" | "newPractice", entry?: string) {
    if (!board || pending.current) return;
    pending.current = true;
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/hive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, guess: entry, date: board.date, boardIndex: board.boardIndex, archiveDate: board.mode === "archive" ? board.date : undefined, mode: board.mode, index: board.count }),
      });
      const data = await response.json();
      if (!response.ok && response.status !== 409) throw new Error(data.error);
      setClockOffset(data.serverNow - Date.now());
      setRemaining(data.deadline ? Math.max(0, Math.ceil((data.deadline - data.serverNow) / 1000)) : 20);
      setBoard(data);
      if (action === "start" && response.ok) setReview(false);
      if (data.count > board.count) {
        setReview(true);
        setGuess("");
        setSuggestion(null);
      }
      if (data.error) setError(data.error);
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not reach the hive.");
    } finally {
      pending.current = false;
      setBusy(false);
    }
  }

  useEffect(() => {
    if (!board?.deadline) return;
    const tick = () => {
      const seconds = Math.max(0, Math.ceil((board.deadline! - Date.now() - clockOffset) / 1000));
      setRemaining(seconds);
      if (!seconds && !pending.current && !error) void send("expire");
    };
    const interval = window.setInterval(tick, 150);
    tick();
    return () => window.clearInterval(interval);
  }, [board, clockOffset, error]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!guess.trim() || !remaining || pending.current) return;
    const candidate = spellingSuggestion(guess);
    if (candidate) setSuggestion(candidate);
    else void send("guess", guess);
  }

  const results = review ? null : board?.results;
  const lastVerdict = board?.count ? verdict(board.tiers[board.count - 1]) : null;
  const depth = depthForTiers(board?.tiers ?? []);
  const queenReached = reachedQueen(depth);
  const location = locationForDepth(depth);
  const score = results?.reduce((total, row) => total + row.points, 0) ?? 0;
  const maximum = board?.maxPoints ?? 0;
  const ratio = maximum ? score / maximum : 0;
  const rank = ratio >= .82 ? "Queen Bee" : ratio >= .62 ? "Royal Advisor" : ratio >= .4 ? "Busy Bee" : "Lone Bee";
  const perfect = Boolean(results && maximum > 0 && score >= maximum);
  const cameraTransitionMs = results ? 1900 : travelling ? 900 : 1100;

  useEffect(() => {
    if (!playing) setCameraDepth(0);
    // Results stay at the final depth — the camera never travels back up.
    // If the queen wasn't reached, her glow waits below (QueenBelowHint).
    else if (results) setCameraDepth(depth);
    else if (!review) setCameraDepth(depth);
    // review: hold the camera where the last question was asked; startNext
    // releases it so the descent itself is the between-prompt beat. After a
    // wrong answer depth is unchanged, so releasing it holds the camera
    // exactly still.
  }, [playing, results, review, depth]);

  const date = board && new Intl.DateTimeFormat("en", { dateStyle: "medium", timeZone: "America/Chicago" })
    .format(new Date(board.date + "T12:00:00Z"));

  async function startCheckout() {
    setCheckoutBusy(true);
    try {
      const response = await fetch("/api/checkout", { method: "POST" });
      const data = await response.json();
      if (data.url) window.location.href = data.url;
      else setError(data.error ?? "Checkout unavailable.");
    } catch {
      setError("Could not reach checkout.");
    } finally {
      setCheckoutBusy(false);
    }
  }

  function finishTravel() {
    if (travelTimer.current) { window.clearTimeout(travelTimer.current); travelTimer.current = null; }
    setTravelling(false);
    void send("start");
  }

  function startNext() {
    // Matched answer: camera descends to the new depth during the beat.
    // Wrong answer: depth is unchanged, so the camera holds still.
    setCameraDepth(depth);
    if (reducedMotion) { void send("start"); return; }
    setTravelling(true);
    travelTimer.current = window.setTimeout(finishTravel, 900);
  }

  async function enterMode(nextMode: "daily" | "archive" | "practice", date?: string, fresh = false) {
    setPlaying(false);
    setAdDismissed(false);
    setChallengeLink("");
    setChallengeCopied(false);
    setChallengeError("");
    await loadBoard(nextMode, date, fresh);
    setPlaying(true);
  }

  async function copyScore() {
    if (!results || !board) return;
    const cells = results.map(row => row.tier === 0 ? "🟨" : row.points ? "🟧" : "⬛").join("");
    const label = board.mode === "practice" ? "Practice" : board.date;
    const message = `🐝 The Hive Mind · ${label}\n${cells}\n${score}/${maximum} · ${rank}\n${window.location.origin}`;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setShare(message);
    }
  }

  // Challenge a friend to this exact board (daily/archive only — practice
  // boards have no date a duel token can carry). The server mints the
  // signed token from its own record of the finished run.
  async function createChallenge() {
    if (!board || (board.mode !== "daily" && board.mode !== "archive")) return;
    setChallengeBusy(true);
    setChallengeError("");
    try {
      const response = await fetch("/api/hive", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "createDuel",
          mode: board.mode,
          date: board.date,
          boardIndex: board.boardIndex,
          ...(board.mode === "archive" ? { archiveDate: board.date } : {}),
          ...(challengeName.trim() ? { name: challengeName.trim() } : {}),
        }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "Could not create a challenge link.");
      const link = data.duelPath
        ? new URL(data.duelPath, window.location.origin).href
        : `${window.location.origin}/duel?c=${data.duelToken}`;
      setChallengeLink(link);
      try {
        await navigator.clipboard.writeText(link);
        setChallengeCopied(true);
      } catch {
        setChallengeCopied(false);
      }
    } catch (failure) {
      setChallengeError(
        failure instanceof Error ? failure.message : "Could not create a challenge link.",
      );
    } finally {
      setChallengeBusy(false);
    }
  }

  return (
    <main className={`${playing && board && !results ? "shell arcade" : "shell"}${playing && queenReached ? " queen-chamber" : ""}${reducedMotion ? " reduced-motion" : ""}`} style={{ "--depth": cameraDepth } as CSSProperties}>
      <HiveWorld cameraDepth={cameraDepth} depth={depth} perfect={perfect} reduced={reducedMotion} transitionMs={cameraTransitionMs} />
      <Particles depth={cameraDepth} reduced={reducedMotion} />
      {results && !queenReached && <QueenBelowHint />}
      {playing && board && <BeeBuddy reduced={reducedMotion} />}
      <header className="masthead">
        <button className="brand" onClick={() => setPlaying(false)}><Hexagon size={22} aria-hidden /> The Hive Mind</button>
        <GamesNav current="daily" />
        <span className="masthead-actions">
          <button type="button" className="mode motion-toggle" aria-pressed={lowPower}
            onClick={() => { const next = !lowPower; setLowPower(next); window.localStorage.setItem("hive-low-power", next ? "1" : "0"); }}>
            Motion: {reducedMotion ? "Off" : "On"}
          </button>
          <a className="mode" href="https://github.com/iesl/protoqa-data" target="_blank" rel="noreferrer">Survey data: ProtoQA</a>
        </span>
      </header>

      {!playing && (
        <section className="hero">
          <div className="emblem" aria-hidden><span>🐝</span></div>
          <p className="eyebrow">{mode === "practice" ? "Practice hive" : mode === "archive" ? `Archive hive / ${date}` : date ? `Daily hive / ${date}` : "Daily hive"}</p>
          <h1>Think like<br /><em>the hive.</em></h1>
          <p className="intro">Seven questions. Twenty seconds per guess. Guess what most people would say and make your way to the queen.</p>
          <button className="primary" disabled={!board && !error} onClick={() => board ? (setPlaying(true), !board.deadline && !board.count && void send("start")) : void loadBoard()}>
            {results ? "See your results" : board?.count ? "Continue your hive" : board ? "Enter the hive" : error ? "Try again" : "Opening the hive…"}
            <ArrowRight size={20} aria-hidden />
          </button>
          <details>
            <summary>How to play</summary>
            <p>You have 20 seconds to type and confirm each guess. Take your time between chambers. Each locked guess gets a verdict. Better guesses move you down toward the queen: Hive-Minded +3 depth, Common Thought +2, Same Field +1, Wrong Hive +0 — the hive holds still, and you never move backwards. Reach {QUEEN_DEPTH} depth to enter the Queen’s Chamber: three Hive-Minded answers and three Common Thoughts gets you there, even with one miss. The answer breakdowns open after the seventh guess. A new board opens at midnight Central.</p>
          </details>
          <nav className="mini-cards" aria-label="More hive games">
            <a className="mini-card mini-card-rush" href="/rush">
              <span className="mini-card-icon"><Zap size={22} aria-hidden /></span>
              <span className="mini-card-text">
                <strong>Pollen Rush</strong>
                <span>60 seconds, prompt after prompt. Streaks multiply your points.</span>
              </span>
              <ArrowRight size={18} aria-hidden />
            </a>
            <a className="mini-card mini-card-reverse" href="/reverse">
              <span className="mini-card-icon"><ArrowLeftRight size={22} aria-hidden /></span>
              <span className="mini-card-text">
                <strong>Reverse Hive</strong>
                <span>The rarest listed answer wins — the top answer earns only 5. Unlimited &amp; free.</span>
              </span>
              <ArrowRight size={18} aria-hidden />
            </a>
          </nav>
          {premiumNotice && <p className="premium-notice" role="status">{premiumNotice}</p>}
          {board && (
            <section className="premium-box" aria-label={premiumEnabled || board.premium ? "Hive Premium" : "More boards"}>
              {board.premium || !premiumEnabled ? (
                <>
                  {board.premium
                    ? <p><strong>👑 Premium active.</strong> Play any past board or practice without limits.</p>
                    : <p><strong>More boards.</strong> Replay a past day or practice without limits — free while Premium is paused.</p>}
                  <div className="premium-actions">
                    <label>Archive date <input type="date" value={archiveDate} max={new Date(Date.now() - 86400000).toISOString().slice(0, 10)} onChange={event => setArchiveDate(event.target.value)} /></label>
                    <button disabled={!archiveDate} onClick={() => void enterMode("archive", archiveDate)}>Play archive</button>
                    <button onClick={() => void enterMode("practice", undefined, true)}>Unlimited practice</button>
                    {mode !== "daily" && <button onClick={() => void enterMode("daily")}>Back to today</button>}
                  </div>
                </>
              ) : (
                <>
                  <p><strong>Hive Premium — $5 once.</strong> Remove ads, unlock the archive and unlimited practice. No subscription.</p>
                  <button className="primary" disabled={!board.checkoutAvailable || checkoutBusy} onClick={() => void startCheckout()}>
                    {board.checkoutAvailable ? (checkoutBusy ? "Opening checkout…" : "Go Premium — $5") : "Premium coming soon"}
                  </button>
                </>
              )}
            </section>
          )}
        </section>
      )}

      {error && <p className="error" role="alert">{error}</p>}

      {playing && board && (
        <section className="game">
          <div className="flight-hud">
            <p className="eyebrow">{location} / Chamber {Math.min(board.count + (review || results ? 0 : 1), 7)} of 7</p>
            <p className="depth-readout"><span>Hive depth</span> <strong>{Math.round(depth / MAX_DEPTH * 100)}%</strong></p>
          </div>
          <ol className="comb" aria-label="Honeycomb progress">
            {Array.from({ length: 7 }, (_, index) => (
              <li key={index} className={index < board.count ? "filled " + verdict(board.tiers[index]).className : index === board.count ? "active" : ""}
                aria-label={`Chamber ${index + 1}${index < board.count ? ", locked" : ""}`}
                aria-current={index === board.count ? "step" : undefined}>
                {index === 6 ? <Crown size={20} aria-hidden /> : index < board.count ? <Check size={18} aria-hidden /> : index + 1}
              </li>
            ))}
          </ol>

          <div className="verdict-area" role="status">
            {lastVerdict && !review && (
              <p key={board.count} className={`verdict ${lastVerdict.className}`}>
                <span>Chamber {board.count}</span> {lastVerdict.label} <span className="depth-step">{depthStepLabel(lastVerdict.step)}</span>
              </p>
            )}
          </div>

          {review && lastVerdict ? (
            <div className="panel finale round-review">
              <p className="eyebrow">Chamber {board.count} of 7</p>
              <h2 ref={summary} tabIndex={-1} className={lastVerdict.className}>{board.last?.guess ? lastVerdict.label : "Time’s up"}</h2>
              {board.last?.guess && <p>Your guess <strong>{board.last.guess}</strong></p>}
              <p><strong>+{board.last?.points ?? 0}</strong> honey points · <strong>{depthStepLabel(lastVerdict.step)}</strong>{lastVerdict.step > 0 ? " toward the queen" : ""}</p>
              {queenReached && <p className="queen-note">👑 You’ve reached the Queen’s Chamber — she’s waiting below.</p>}
              {board.count === 4 && !board.premium && !adDismissed && (
                <div className="interstitial">
                  <HouseAd slot="interstitial" />
                  <button onClick={() => setAdDismissed(true)}>Dismiss ad</button>
                </div>
              )}
              <button className="primary" disabled={busy || travelling} onClick={() => board.results ? setReview(false) : startNext()}>
                {board.results ? "See full results" : "Start next question"}
              </button>
            </div>
          ) : !results && board.deadline ? (
            <div className="playfield">
              <div className="panel prompt-panel"><p className="eyebrow">Chamber {board.count + 1} of 7</p>
              <h2 id="prompt">{board.prompt}</h2><p className="round-clock">Time left <strong>{remaining}s</strong></p></div>
              <form className="answer-dock" onSubmit={submit}>
                <label htmlFor="guess">What would most people say?</label>
                <input id="guess" ref={input} aria-describedby="prompt" value={guess} onChange={event => { setGuess(event.target.value); setSuggestion(null); }}
                  maxLength={60} autoComplete="off" spellCheck placeholder="Type your guess" readOnly={busy} required />
                <button className="primary" disabled={busy || !guess.trim() || !remaining || Boolean(suggestion)}>
                  {busy ? "Locking guess…" : board.count === 6 ? "Lock guess and reveal" : "Lock in guess"} <ArrowRight size={20} aria-hidden />
                </button>
                {suggestion && <div className="spell-confirm" role="group" aria-label="Spelling confirmation">
                  <p>Did you mean <strong>{suggestion}</strong>?</p>
                  <button type="button" disabled={busy || !remaining} onClick={() => void send("guess", suggestion)}>Use {suggestion}</button>
                  <button type="button" disabled={busy || !remaining} onClick={() => void send("guess", guess)}>Keep my guess</button>
                </div>}
                {error && !remaining && <button type="button" onClick={() => void send("expire")}>Retry timeout</button>}
              </form>
            </div>
          ) : results ? (
            <>
              <div className={`panel finale ${queenReached ? "queen-reached" : ""}${perfect ? " queen-perfect" : ""}`}>
                {queenReached ? (
                  <div className="queen-audience">
                    <QueenBee state={perfect ? "perfect" : "revealed"} />
                  </div>
                ) : <Crown size={42} aria-hidden />}
                <p className="eyebrow">{perfect ? "👑 A perfect audience" : queenReached ? "👑 You reached the Queen’s Chamber" : `The queen remains ${QUEEN_DEPTH - depth} depth away`}</p>
                <h2 ref={summary} tabIndex={-1}>{rank}</h2>
                <p><strong>{score} / {maximum}</strong> honey points</p>
                {perfect
                  ? <p className="queen-note">Every answer, the hive’s own. The queen receives you herself — crown, wings, attendants and all.</p>
                  : queenReached
                    ? <p className="queen-note">She’s here. You made it all the way down to her.</p>
                    : <p className="queen-note">Her chamber still glows below you — {QUEEN_DEPTH - depth} depth beyond this run.</p>}
                <p>Ranked by how common each answer is.</p>
                <button className="primary" onClick={() => void copyScore()}>
                  <Share2 size={18} aria-hidden /> {copied ? "Copied!" : "Copy score"}
                </button>
                {share && <textarea aria-label="Score to copy" value={share} readOnly onFocus={event => event.target.select()} />}
                {(board.mode === "daily" || board.mode === "archive") && (
                  <div className="challenge-box">
                    <p><strong>Challenge a friend</strong> to this exact board — they play the same seven questions and try to beat your {score}.</p>
                    <div className="challenge-row">
                      <label className="challenge-name">
                        Your name <span>(optional)</span>
                        <input value={challengeName} onChange={event => setChallengeName(event.target.value)}
                          maxLength={24} autoComplete="off" placeholder="e.g. Ryan" />
                      </label>
                      <button className="primary" disabled={challengeBusy} onClick={() => void createChallenge()}>
                        <Swords size={18} aria-hidden /> {challengeBusy ? "Creating link…" : "Challenge a friend"}
                      </button>
                    </div>
                    {challengeLink && (
                      <p className="challenge-link-row">
                        <input aria-label="Challenge link" value={challengeLink} readOnly onFocus={event => event.target.select()} />
                        <span role="status">{challengeCopied ? "Copied — send it to a friend!" : "Copy this link and send it."}</span>
                      </p>
                    )}
                    {challengeError && <p className="error" role="alert">{challengeError}</p>}
                  </div>
                )}
              </div>
              {!board.premium && <HouseAd slot="results" />}
              {board.mode === "practice" && (
                <button className="primary" disabled={busy} onClick={() => void enterMode("practice", undefined, true)}>Play another practice board</button>
              )}
              {results.map((row, index) => (
                <article className="panel breakdown" key={row.prompt}>
                  <p className="eyebrow">Chamber {index + 1}</p>
                  <h3>{row.prompt}</h3>
                  <p className="your-guess">Your guess <strong>{row.guess || "Timed out"}</strong> · <span className={verdict(row.tier).className}>{verdict(row.matched).label}</span></p>
                  {verdicts.slice(0, 3).map((group, tier) => {
                    const choices = row.choices.filter(choice => choice.tier === tier);
                    if (!choices.length) return null;
                    return <section className="answer-tier" key={group.label}>
                      <h4 className={group.className}>{group.label}</h4>
                      <ul>{choices.map(choice => (
                        <li key={choice.label} className={row.choices[row.matched] === choice ? "matched" : ""}>
                          <div><span>{choice.label}{row.choices[row.matched] === choice && " ✓"}</span>
                            <strong>{choice.pct === null ? "" : `${choice.pct}%`}</strong></div>
                          {choice.pct !== null && <div className="track" aria-hidden><span style={{ width: `${choice.pct}%` }} /></div>}
                        </li>
                      ))}</ul>
                    </section>;
                  })}
                </article>
              ))}
            </>
          ) : <button className="primary" disabled={busy} onClick={() => void send("start")}>Start question</button>}
        </section>
      )}
      {travelling && (
        <button type="button" className="descending-overlay" onClick={finishTravel}
          aria-label={lastVerdict && lastVerdict.step === 0 ? "The hive holds still — tap to continue" : "Travelling through the hive — tap to skip"}>
          <span className={`descending-text${lastVerdict && lastVerdict.step === 0 ? " holding" : ""}`}>{lastVerdict && lastVerdict.step === 0 ? "THE HIVE HOLDS ITS BREATH…" : queenReached ? "INTO THE QUEEN’S CHAMBER…" : "DEEPER INTO THE HIVE…"}</span>
        </button>
      )}
      <footer><span>New board at midnight Central</span><nav aria-label="Footer" style={{display:"flex",gap:"1rem",flexWrap:"wrap"}}><a href="/about">About</a><a href="/how-to-play">How to Play</a><a href="/faq">FAQ</a><a href="/articles">Articles</a><a href="/archive-info">Archive</a><a href="https://github.com/iesl/protoqa-data">Survey data from ProtoQA</a><a href="/privacy">Privacy</a><a href="/terms">Terms</a></nav></footer>
    </main>
  );
}

"use client";

/**
 * Shared games chrome for the mini-games (Build: client mini-games).
 *
 * Self-contained on purpose: the content-pages nav may be merged with this
 * later by the coordinator, so everything the mini pages need — the games
 * nav, the mini masthead, and the motion preference — lives in this one
 * file and depends only on globals.css classes.
 *
 * Motion preference mirrors app/page.tsx exactly: the localStorage
 * "hive-low-power" toggle OR the OS prefers-reduced-motion setting.
 */

import { useEffect, useState } from "react";
import { Hexagon } from "lucide-react";

export type GameKey = "daily" | "rush" | "reverse" | "duel";

const GAMES: { key: GameKey; label: string; href: string }[] = [
  { key: "daily", label: "Daily Hive", href: "/" },
  { key: "rush", label: "Pollen Rush", href: "/rush" },
  { key: "reverse", label: "Reverse Hive", href: "/reverse" },
];

/** Daily / Pollen Rush / Reverse Hive pill nav. Duel has no pill of its
 *  own (it is reached by link), so on /duel nothing is marked current. */
export function GamesNav({ current }: { current: GameKey }) {
  return (
    <nav className="games-nav" aria-label="Games">
      {GAMES.map(game => (
        <a
          key={game.key}
          href={game.href}
          className={`games-nav-link${game.key === current ? " current" : ""}`}
          aria-current={game.key === current ? "page" : undefined}
        >
          {game.label}
        </a>
      ))}
    </nav>
  );
}

/**
 * Motion preference shared by the mini pages: manual toggle persisted in
 * localStorage ("hive-low-power", same key as the home page) combined with
 * the OS-level prefers-reduced-motion media query.
 */
export function useMotionPreference() {
  const [lowPower, setLowPower] = useState(false);
  const [systemReduced, setSystemReduced] = useState(false);

  useEffect(() => {
    setLowPower(window.localStorage.getItem("hive-low-power") === "1");
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setSystemReduced(mq.matches);
    const onMq = (event: MediaQueryListEvent) => setSystemReduced(event.matches);
    mq.addEventListener("change", onMq);
    return () => mq.removeEventListener("change", onMq);
  }, []);

  const toggle = () => {
    setLowPower(prev => {
      const next = !prev;
      window.localStorage.setItem("hive-low-power", next ? "1" : "0");
      return next;
    });
  };

  return { lowPower, reduced: lowPower || systemReduced, toggle };
}

/** Masthead for the mini pages: brand home link, games nav, motion toggle. */
export function MiniMasthead({
  current,
  reduced,
  lowPower,
  onToggleMotion,
}: {
  current: GameKey;
  reduced: boolean;
  lowPower: boolean;
  onToggleMotion: () => void;
}) {
  return (
    <header className="masthead mini-masthead">
      <a className="brand" href="/">
        <Hexagon size={22} aria-hidden /> The Hive Mind
      </a>
      <GamesNav current={current} />
      <span className="masthead-actions">
        <button
          type="button"
          className="mode motion-toggle"
          aria-pressed={lowPower}
          onClick={onToggleMotion}
        >
          Motion: {reduced ? "Off" : "On"}
        </button>
      </span>
    </header>
  );
}

/** Footer for the mini pages, matching the home footer. */
export function MiniFooter() {
  return (
    <footer>
      <span>
        New Daily board at midnight Central ·{" "}
        <a href="https://github.com/iesl/protoqa-data">Survey data from ProtoQA</a>
      </span>
      <span>
        <a href="/privacy">Privacy</a> · <a href="/terms">Terms</a>
      </span>
    </footer>
  );
}

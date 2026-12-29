"use client";

/**
 * Hive Mind v3 — the tall world.
 *
 * A Krillion-style vertical place you travel through, drawn entirely with
 * original inline SVG/CSS (no external assets). The world is a 700vh track
 * inside a fixed viewport; the camera is a single translateY driven by the
 * existing game depth (0–21, queen's chamber at >= 15; v4 no-backwards).
 *
 * Camera mapping: offset = min(depth, 16) * 37.5vh, so
 *   depth 0  -> sky / meadow          (viewport centre ~50vh)
 *   depth 3  -> tree + hanging hive   (~163vh)
 *   depth 5  -> outer comb            (~238vh)
 *   depth 8  -> honey stores          (~350vh)
 *   depth 10 -> brood chambers        (~425vh)
 *   depth 12 -> royal jelly           (~500vh)
 *   depth 15 -> queen's chamber       (~613vh, queen centred ~638vh)
 *   depth 16+-> bottom of the world   (queen fully framed)
 */

import { useEffect, useId, useState, type CSSProperties } from "react";
import { QUEEN_DEPTH } from "./api/hive/depth";

export type QueenState = "glimpse" | "revealed" | "perfect";

export const WORLD_HEIGHT_VH = 700;
const CAMERA_MAX_DEPTH = 16;
const VH_PER_DEPTH = (WORLD_HEIGHT_VH - 100) / CAMERA_MAX_DEPTH; // 37.5

export function cameraOffsetVh(depth: number) {
  return Math.min(Math.max(depth, 0), CAMERA_MAX_DEPTH) * VH_PER_DEPTH;
}

/** Deterministic pseudo-random in [0,1) so SSR and client agree. */
function rand(i: number, salt: number) {
  const x = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return x - Math.floor(x);
}

const markers = [
  { depth: 0, text: "the meadow — mind the guards" },
  { depth: 3, text: "the hive entrance. no knocking." },
  { depth: 5, text: "outer comb — wax, still warm" },
  { depth: 8, text: "honey stores. a bee makes ~1/12 tsp in her life" },
  { depth: 10, text: "brood chambers — shh, they're dreaming" },
  { depth: 12, text: "royal jelly. only for the queen." },
  { depth: 15, text: "the queen is here" },
];

/* ------------------------------------------------------------------ bees */

function BeeSilhouette({ style, flip = false, tone = "#2c1a0d" }: {
  style?: CSSProperties; flip?: boolean; tone?: string;
}) {
  return (
    <span className={`world-bee${flip ? " flip" : ""}`} style={style} aria-hidden="true">
      <svg viewBox="0 0 64 48">
        <ellipse cx="26" cy="13" rx="14" ry="7" fill="#fff7e0" opacity=".55" transform="rotate(-26 26 13)" />
        <ellipse cx="42" cy="11" rx="11" ry="6" fill="#fff7e0" opacity=".4" transform="rotate(18 42 11)" />
        <ellipse cx="32" cy="30" rx="19" ry="14" fill={tone} />
        <path d="M25 18 q-3 12 0 24 M37 17 q-3 13 0 26" stroke="#ffc355" strokeWidth="4.5" fill="none" opacity=".85" />
        <path d="M13 30 l-8 3 8 3z" fill={tone} />
      </svg>
    </span>
  );
}

/* ----------------------------------------------------------------- queen */

/**
 * The queen herself: larger than any worker, long tapered abdomen, crown,
 * translucent veined wings, attendants at her sides. States:
 *  - glimpse:  dark silhouette in golden glow (approaching, depth 10–14)
 *  - revealed: fully lit (depth >= QUEEN_DEPTH=15, and results when reached)
 *  - perfect:  audience — bigger, rotating golden rays, attendants bowing
 */
export function QueenBee({ state, attendants = true, className = "" }: {
  state: QueenState; attendants?: boolean; className?: string;
}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const body = `queen-body-${uid}`;
  const wing = `queen-wing-${uid}`;
  const cape = `queen-cape-${uid}`;
  return (
    <div className={`queen-bee queen-${state} ${className}`} aria-hidden="true">
      {state === "perfect" && <span className="queen-rays" />}
      <span className="queen-glow" />
      <svg viewBox="0 0 440 470" className="queen-svg">
        <defs>
          <linearGradient id={body} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd98f" />
            <stop offset="45%" stopColor="#f5a83c" />
            <stop offset="100%" stopColor="#c96a17" />
          </linearGradient>
          <linearGradient id={wing} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity=".92" />
            <stop offset="100%" stopColor="#ffe9bd" stopOpacity=".35" />
          </linearGradient>
          <linearGradient id={cape} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8e2f1d" />
            <stop offset="100%" stopColor="#4d150c" />
          </linearGradient>
        </defs>

        {/* royal cape behind the abdomen */}
        <path d="M150 205 Q70 320 96 448 Q220 478 344 448 Q370 320 290 205 Q220 238 150 205 Z" fill={`url(#${cape})`} opacity=".92" />
        <path d="M150 205 Q70 320 96 448 Q220 478 344 448 Q370 320 290 205" fill="none" stroke="#ffb84d" strokeWidth="5" opacity=".8" />

        {/* wings */}
        <g className="queen-wing queen-wing-left">
          <path d="M205 190 Q70 90 34 150 Q14 205 120 238 Q185 252 205 215 Z" fill={`url(#${wing})`} stroke="#fff3d6" strokeWidth="2.5" />
          <path d="M200 205 Q110 160 48 162 M198 218 Q120 210 70 205" stroke="#d9a558" strokeWidth="2" fill="none" opacity=".7" />
        </g>
        <g className="queen-wing queen-wing-right">
          <path d="M235 190 Q370 90 406 150 Q426 205 320 238 Q255 252 235 215 Z" fill={`url(#${wing})`} stroke="#fff3d6" strokeWidth="2.5" />
          <path d="M240 205 Q330 160 392 162 M242 218 Q320 210 370 205" stroke="#d9a558" strokeWidth="2" fill="none" opacity=".7" />
        </g>

        {/* long tapered abdomen */}
        <path d="M220 218 Q292 252 286 340 Q280 424 220 462 Q160 424 154 340 Q148 252 220 218 Z" fill={`url(#${body})`} />
        <path d="M158 292 Q220 322 282 292 L284 322 Q220 352 156 322 Z" fill="#3a2110" opacity=".88" />
        <path d="M162 362 Q220 390 278 362 L272 392 Q220 418 168 392 Z" fill="#3a2110" opacity=".88" />
        <path d="M186 424 Q220 440 254 424 Q240 452 220 462 Q200 452 186 424 Z" fill="#3a2110" opacity=".9" />
        <ellipse cx="188" cy="285" rx="16" ry="52" fill="#fff3d6" opacity=".35" transform="rotate(9 188 285)" />

        {/* little legs */}
        <path d="M168 250 q-34 14 -44 44 M272 250 q34 14 44 44 M176 300 q-30 20 -34 48 M264 300 q30 20 34 48"
          stroke="#3a2110" strokeWidth="9" fill="none" strokeLinecap="round" />

        {/* fuzzy thorax */}
        <circle cx="220" cy="205" r="52" fill="#e8942e" />
        <circle cx="220" cy="205" r="52" fill="none" stroke="#ffd98f" strokeWidth="10" strokeDasharray="3 7" opacity=".75" />
        <ellipse cx="198" cy="182" rx="20" ry="13" fill="#ffe9bd" opacity=".8" transform="rotate(-24 198 182)" />

        {/* jewel necklace */}
        <path d="M186 232 Q220 256 254 232" stroke="#ffe0a0" strokeWidth="4" fill="none" />
        <path d="M220 246 l13 17 -13 17 -13 -17 Z" fill="#c62f4d" stroke="#ffe0a0" strokeWidth="3" />

        {/* head */}
        <circle cx="220" cy="128" r="46" fill="#f7b955" />
        <path d="M196 92 q-16 -34 -42 -42 M244 92 q16 -34 42 -42" stroke="#3a2110" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="150" cy="48" r="9" fill="#ffc355" stroke="#3a2110" strokeWidth="3" />
        <circle cx="290" cy="48" r="9" fill="#ffc355" stroke="#3a2110" strokeWidth="3" />
        <ellipse cx="200" cy="124" rx="10" ry="15" fill="#2c1a0d" />
        <ellipse cx="240" cy="124" rx="10" ry="15" fill="#2c1a0d" />
        <circle cx="203" cy="118" r="3.4" fill="#fff7e0" />
        <circle cx="243" cy="118" r="3.4" fill="#fff7e0" />
        <path d="M202 150 q18 14 36 0" stroke="#2c1a0d" strokeWidth="5" fill="none" strokeLinecap="round" />
        <circle cx="182" cy="146" r="9" fill="#f08a4b" opacity=".65" />
        <circle cx="258" cy="146" r="9" fill="#f08a4b" opacity=".65" />

        {/* crown */}
        <g className="queen-crown">
          <path d="M178 84 L186 38 L208 66 L220 26 L232 66 L254 38 L262 84 Q220 98 178 84 Z"
            fill="#ffd24d" stroke="#a86a12" strokeWidth="4" strokeLinejoin="round" />
          <circle cx="186" cy="34" r="7" fill="#ffe98f" stroke="#a86a12" strokeWidth="3" />
          <circle cx="220" cy="22" r="8" fill="#ffe98f" stroke="#a86a12" strokeWidth="3" />
          <circle cx="254" cy="34" r="7" fill="#ffe98f" stroke="#a86a12" strokeWidth="3" />
          <circle cx="220" cy="76" r="8" fill="#c62f4d" stroke="#a86a12" strokeWidth="3" />
          <circle cx="194" cy="80" r="5.5" fill="#2f7fc6" />
          <circle cx="246" cy="80" r="5.5" fill="#2f7fc6" />
        </g>
      </svg>

      {attendants && (
        <>
          <span className="queen-attendant attendant-left"><AttendantBee /></span>
          <span className="queen-attendant attendant-right"><AttendantBee flip /></span>
        </>
      )}
      {state === "perfect" && (
        <span className="queen-sparkles">
          {Array.from({ length: 14 }, (_, i) => (
            <i key={i} style={{
              left: `${6 + rand(i, 7) * 88}%`,
              top: `${4 + rand(i, 8) * 82}%`,
              animationDelay: `${rand(i, 9) * 2.4}s`,
            }} />
          ))}
        </span>
      )}
    </div>
  );
}

function AttendantBee({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 120 120" className={flip ? "flip" : ""} aria-hidden="true">
      <ellipse cx="42" cy="34" rx="24" ry="12" fill="#fff7e0" opacity=".8" transform="rotate(-28 42 34)" />
      <ellipse cx="80" cy="30" rx="20" ry="10" fill="#fff7e0" opacity=".6" transform="rotate(20 80 30)" />
      <ellipse cx="60" cy="74" rx="34" ry="29" fill="#ffc355" />
      <path d="M46 48 q-5 26 0 52 M66 47 q-5 27 0 54" stroke="#2c1a0d" strokeWidth="10" fill="none" />
      <circle cx="88" cy="66" r="4.4" fill="#2c1a0d" />
      <path d="M84 80 q6 5 11 1" stroke="#2c1a0d" strokeWidth="3.5" fill="none" strokeLinecap="round" />
      <path d="M27 74 l-13 5 13 5z" fill="#2c1a0d" />
      <path d="M52 44 q-4 -16 -16 -22 M72 42 q2 -16 12 -24" stroke="#2c1a0d" strokeWidth="4" fill="none" strokeLinecap="round" />
    </svg>
  );
}

/* ------------------------------------------------------------------ zones */

function SkyZone() {
  const flowers = Array.from({ length: 34 }, (_, i) => ({
    x: 20 + rand(i, 1) * 960,
    y: 800 + rand(i, 2) * 175,
    r: 5 + rand(i, 3) * 8,
    hue: ["#ff8fb2", "#ffd24d", "#ffffff", "#b79ced", "#ff9d5c"][i % 5],
  }));
  const grass = Array.from({ length: 46 }, (_, i) => 10 + i * 22 + rand(i, 4) * 10);
  return (
    <section className="world-zone zone-sky" style={{ top: 0, height: "175vh" }}>
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="sky-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7ec8e8" />
            <stop offset="42%" stopColor="#bfe6ef" />
            <stop offset="72%" stopColor="#f7e3ae" />
            <stop offset="100%" stopColor="#f2c879" />
          </linearGradient>
          <radialGradient id="sun-grad">
            <stop offset="0%" stopColor="#fff6d8" />
            <stop offset="55%" stopColor="#ffd968" />
            <stop offset="100%" stopColor="#ffb84d" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1000" height="1000" fill="url(#sky-grad)" />
        <circle cx="795" cy="165" r="170" fill="url(#sun-grad)" />
        <circle cx="795" cy="165" r="62" fill="#ffe98f" />
        <g className="sun-rays" opacity=".35">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="M795 165 L770 -60 L820 -60 Z" fill="#fff0bc"
              transform={`rotate(${i * 45} 795 165)`} />
          ))}
        </g>
        {/* drifting clouds */}
        <g className="cloud cloud-a" fill="#ffffff" opacity=".92">
          <ellipse cx="210" cy="150" rx="105" ry="34" /><ellipse cx="275" cy="128" rx="72" ry="30" /><ellipse cx="150" cy="132" rx="58" ry="24" />
        </g>
        <g className="cloud cloud-b" fill="#ffffff" opacity=".75">
          <ellipse cx="560" cy="265" rx="88" ry="27" /><ellipse cx="618" cy="246" rx="56" ry="23" />
        </g>
        <g className="cloud cloud-c" fill="#fff7e6" opacity=".6">
          <ellipse cx="120" cy="350" rx="76" ry="22" /><ellipse cx="172" cy="334" rx="48" ry="18" />
        </g>
        {/* distant hills */}
        <path d="M0 700 Q220 590 460 680 T1000 650 V1000 H0 Z" fill="#7fae62" />
        <path d="M0 790 Q300 690 620 775 T1000 750 V1000 H0 Z" fill="#5d9247" />
        <path d="M0 885 Q360 800 700 870 T1000 855 V1000 H0 Z" fill="#48763a" />
        {/* grass blades */}
        <g stroke="#3c6631" strokeWidth="4" strokeLinecap="round" fill="none">
          {grass.map((x, i) => (
            <path key={i} d={`M${x} 1000 q${(rand(i, 5) - .5) * 26} -${46 + rand(i, 6) * 60} ${(rand(i, 7) - .5) * 44} -${80 + rand(i, 8) * 70}`} />
          ))}
        </g>
        {/* flowers */}
        {flowers.map((f, i) => (
          <g key={i}>
            <path d={`M${f.x} ${f.y + 26} v-24`} stroke="#3c6631" strokeWidth="3.5" />
            {[0, 72, 144, 216, 288].map(a => (
              <circle key={a} cx={f.x + Math.cos(a * Math.PI / 180) * f.r} cy={f.y + Math.sin(a * Math.PI / 180) * f.r}
                r={f.r * .72} fill={f.hue} />
            ))}
            <circle cx={f.x} cy={f.y} r={f.r * .55} fill="#f5a83c" />
          </g>
        ))}
      </svg>
      <BeeSilhouette style={{ left: "12%", top: "30%", width: "3.4rem", animationDelay: "0s" }} />
      <BeeSilhouette style={{ left: "74%", top: "44%", width: "2.7rem", animationDelay: "-6s" }} flip />
      <BeeSilhouette style={{ left: "30%", top: "58%", width: "2.3rem", animationDelay: "-11s" }} />
    </section>
  );
}

function TreeZone() {
  const leaves = Array.from({ length: 30 }, (_, i) => ({
    x: 480 + rand(i, 11) * 520,
    y: 10 + rand(i, 12) * 300,
    r: 42 + rand(i, 13) * 74,
    fill: ["#4a7d3a", "#5d9247", "#3c6631", "#6fa855"][i % 4],
  }));
  return (
    <section className="world-zone zone-tree" style={{ top: "105vh", height: "175vh" }}>
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="tree-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#a8d8e8" />
            <stop offset="55%" stopColor="#e9d9a8" />
            <stop offset="100%" stopColor="#8a6a3d" />
          </linearGradient>
          <linearGradient id="bark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#4d3220" />
            <stop offset="45%" stopColor="#7a5230" />
            <stop offset="100%" stopColor="#3c2617" />
          </linearGradient>
          <linearGradient id="skep" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#e8b45e" />
            <stop offset="100%" stopColor="#a86a24" />
          </linearGradient>
        </defs>
        <rect width="1000" height="1000" fill="url(#tree-sky)" />
        {/* light shafts through the canopy */}
        <g fill="#fff3c4" opacity=".28">
          <path d="M120 0 L300 0 L120 1000 L-60 1000 Z" />
          <path d="M420 0 L520 0 L430 1000 L300 1000 Z" />
        </g>
        {/* far meadow strip + fence of grass at the bottom */}
        <path d="M0 880 Q320 815 640 870 T1000 850 V1000 H0 Z" fill="#557f42" />
        {/* trunk, right of centre so the card doesn't hide the hive */}
        <path d="M760 1000 Q745 640 775 380 Q790 250 830 130 L930 130 Q880 300 875 520 Q872 780 905 1000 Z" fill="url(#bark)" />
        <path d="M800 980 Q795 650 820 400 M845 980 Q838 700 855 460" stroke="#2e1c10" strokeWidth="7" fill="none" opacity=".55" />
        {/* branches */}
        <path d="M820 240 Q640 150 470 165 Q640 205 800 300 Z" fill="url(#bark)" />
        <path d="M845 170 Q960 90 1010 95 L1010 165 Q930 190 860 225 Z" fill="url(#bark)" />
        <path d="M800 330 Q660 300 560 345 Q680 360 790 385 Z" fill="url(#bark)" />
        {/* canopy */}
        {leaves.map((l, i) => <circle key={i} cx={l.x} cy={l.y} r={l.r} fill={l.fill} opacity=".92" />)}
        <g fill="#7fb35e" opacity=".8">
          {leaves.slice(0, 12).map((l, i) => <circle key={i} cx={l.x - 18} cy={l.y - 14} r={l.r * .45} />)}
        </g>
        {/* rope + hanging hive */}
        <path d="M640 178 L640 330" stroke="#6b4a2a" strokeWidth="7" strokeDasharray="12 7" />
        <g>
          <path d="M640 330 Q760 345 772 470 Q780 590 712 668 Q640 712 568 668 Q500 590 508 470 Q520 345 640 330 Z" fill="url(#skep)" />
          {[392, 448, 504, 560, 614].map((y, i) => (
            <path key={y} d={`M${522 - i * 4} ${y} Q640 ${y + 34} ${758 + i * 4} ${y}`}
              stroke="#8a5518" strokeWidth="9" fill="none" opacity=".75" />
          ))}
          <ellipse cx="640" cy="612" rx="46" ry="34" fill="#241207" />
          <ellipse cx="640" cy="612" rx="46" ry="34" fill="none" stroke="#ffbe5b" strokeWidth="5" opacity=".9" />
          <ellipse cx="640" cy="618" rx="26" ry="17" fill="#ffb84d" opacity=".55" />
          <path d="M560 400 Q545 520 575 625" stroke="#ffe0a0" strokeWidth="12" fill="none" opacity=".45" strokeLinecap="round" />
        </g>
        {/* falling leaves */}
        <g fill="#6fa855">
          {Array.from({ length: 8 }, (_, i) => (
            <ellipse key={i} className="falling-leaf" cx={140 + rand(i, 14) * 700} cy={180 + rand(i, 15) * 480}
              rx="13" ry="7" style={{ animationDelay: `${-rand(i, 16) * 9}s` }} />
          ))}
        </g>
      </svg>
      <BeeSilhouette style={{ left: "58%", top: "52%", width: "3rem", animationDelay: "-3s" }} />
      <BeeSilhouette style={{ left: "76%", top: "66%", width: "2.5rem", animationDelay: "-8s" }} flip />
      <BeeSilhouette style={{ left: "16%", top: "38%", width: "2.6rem", animationDelay: "-14s" }} />
    </section>
  );
}

/** Shared comb wall: hex pattern + a dark central descent shaft with rim light. */
function CombWall({ id, base, cell, stroke, shaft, highlights }: {
  id: string; base: string; cell: string; stroke: string; shaft: string;
  highlights: { x: number; y: number; fill: string; opacity: number }[];
}) {
  const hex = "0,-34 29,-17 29,17 0,34 -29,17 -29,-17";
  return (
    <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id={`comb-${id}`} width="58" height="102" patternUnits="userSpaceOnUse">
          <rect width="58" height="102" fill={base} />
          {[[0, 0], [58, 0], [29, 51], [0, 102], [58, 102]].map(([x, y], i) => (
            <polygon key={i} points={hex} transform={`translate(${x} ${y})`}
              fill={cell} stroke={stroke} strokeWidth="4" />
          ))}
        </pattern>
        <radialGradient id={`shaft-${id}`} cx=".5" cy=".5" r=".65">
          <stop offset="0%" stopColor={shaft} stopOpacity=".96" />
          <stop offset="78%" stopColor={shaft} stopOpacity=".82" />
          <stop offset="100%" stopColor={shaft} stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`shade-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#000000" stopOpacity=".38" />
          <stop offset="30%" stopColor="#000000" stopOpacity="0" />
          <stop offset="100%" stopColor="#000000" stopOpacity=".5" />
        </linearGradient>
      </defs>
      <rect width="1000" height="1000" fill={`url(#comb-${id})`} />
      {highlights.map((h, i) => (
        <polygon key={i} points={hex} transform={`translate(${h.x} ${h.y}) scale(1.55)`}
          fill={h.fill} opacity={h.opacity} stroke={stroke} strokeWidth="2.5" />
      ))}
      {/* the way down: a vertical shaft through the comb */}
      <ellipse cx="500" cy="500" rx="215" ry="560" fill={`url(#shaft-${id})`} />
      <path d="M318 0 Q285 500 318 1000 M682 0 Q715 500 682 1000"
        stroke="#ffb84d" strokeWidth="5" fill="none" opacity=".4" />
      <rect width="1000" height="1000" fill={`url(#shade-${id})`} />
    </svg>
  );
}

function cellHighlights(salt: number, fills: string[], count = 26) {
  return Array.from({ length: count }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    return {
      x: 500 + side * (265 + rand(i, salt) * 215),
      y: 40 + rand(i, salt + 1) * 920,
      fill: fills[i % fills.length],
      opacity: .5 + rand(i, salt + 2) * .5,
    };
  });
}

function OuterCombZone() {
  return (
    <section className="world-zone zone-comb" style={{ top: "215vh", height: "175vh" }}>
      <CombWall id="outer" base="#6e421c" cell="#96602a" stroke="#4d2c10" shaft="#2a170b"
        highlights={cellHighlights(21, ["#c98a3d", "#7a4c1e", "#e0a44e", "#5d3a16"])} />
      <BeeSilhouette style={{ left: "10%", top: "34%", width: "2.8rem", animationDelay: "-5s" }} tone="#1d1007" />
      <BeeSilhouette style={{ left: "82%", top: "58%", width: "2.4rem", animationDelay: "-10s" }} flip tone="#1d1007" />
    </section>
  );
}

function HoneyZone() {
  const drips = [90, 205, 790, 905, 150, 845];
  return (
    <section className="world-zone zone-honey" style={{ top: "325vh", height: "175vh" }}>
      <CombWall id="honey" base="#7a4a16" cell="#a86a1e" stroke="#54300c" shaft="#241204"
        highlights={cellHighlights(31, ["#ffb84d", "#e8942e", "#ffd98f", "#c97a1a"], 32)} />
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="zone-overlay" aria-hidden="true">
        <defs>
          <linearGradient id="honey-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffd968" />
            <stop offset="100%" stopColor="#d97e14" />
          </linearGradient>
        </defs>
        {drips.map((x, i) => (
          <g key={x} className="honey-drip" style={{ animationDelay: `${-i * 1.7}s` }}>
            <path d={`M${x - 17} ${60 + (i % 3) * 90} q17 130 17 210 q0 34 -17 34 q-17 0 -17 -34 q0 -80 0 -210 Z`}
              fill="url(#honey-grad)" opacity=".92" transform={`translate(${17} 0)`} />
            <ellipse cx={x + 9} cy={150 + (i % 3) * 90} rx="5" ry="52" fill="#fff3d6" opacity=".55" />
          </g>
        ))}
        {/* glossy pools at the foot of the stores */}
        <ellipse cx="150" cy="955" rx="215" ry="52" fill="url(#honey-grad)" />
        <ellipse cx="855" cy="960" rx="225" ry="56" fill="url(#honey-grad)" />
        <ellipse cx="105" cy="940" rx="80" ry="15" fill="#fff3d6" opacity=".6" />
        <ellipse cx="805" cy="944" rx="86" ry="16" fill="#fff3d6" opacity=".6" />
      </svg>
      <BeeSilhouette style={{ left: "8%", top: "62%", width: "2.6rem", animationDelay: "-2s" }} tone="#1d1007" />
      <BeeSilhouette style={{ left: "84%", top: "30%", width: "2.9rem", animationDelay: "-9s" }} flip tone="#1d1007" />
    </section>
  );
}

function BroodZone() {
  const domes = Array.from({ length: 30 }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    return { x: 500 + side * (280 + rand(i, 41) * 200), y: 60 + rand(i, 42) * 880, r: 26 + rand(i, 43) * 22 };
  });
  const larvae = Array.from({ length: 10 }, (_, i) => {
    const side = i % 2 ? 1 : -1;
    return { x: 500 + side * (300 + rand(i, 44) * 170), y: 110 + rand(i, 45) * 780 };
  });
  return (
    <section className="world-zone zone-brood" style={{ top: "435vh", height: "175vh" }}>
      <CombWall id="brood" base="#5d3a1c" cell="#7d5226" stroke="#3c2410" shaft="#1c0f06"
        highlights={cellHighlights(51, ["#a87a42", "#6b4722", "#c49a5c"], 20)} />
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="zone-overlay" aria-hidden="true">
        {/* capped brood domes */}
        {domes.map((d, i) => (
          <g key={i}>
            <circle cx={d.x} cy={d.y} r={d.r} fill="#c49a5c" stroke="#6b4722" strokeWidth="4" />
            <ellipse cx={d.x - d.r * .32} cy={d.y - d.r * .36} rx={d.r * .4} ry={d.r * .24} fill="#ecd3a0" opacity=".8" />
          </g>
        ))}
        {/* larvae curled in open cells */}
        {larvae.map((l, i) => (
          <g key={i}>
            <circle cx={l.x} cy={l.y} r="34" fill="#2a170b" stroke="#6b4722" strokeWidth="4" />
            <path d={`M${l.x - 15} ${l.y + 12} q4 -26 24 -24 q17 2 12 18 q-4 13 -18 10`}
              stroke="#fff3d6" strokeWidth="11" fill="none" strokeLinecap="round" />
          </g>
        ))}
      </svg>
      <BeeSilhouette style={{ left: "12%", top: "44%", width: "2.7rem", animationDelay: "-7s" }} tone="#140b04" />
      <BeeSilhouette style={{ left: "80%", top: "70%", width: "2.4rem", animationDelay: "-13s" }} flip tone="#140b04" />
    </section>
  );
}

function RoyalJellyZone() {
  const pools = [
    { x: 140, y: 830, rx: 190, ry: 46 }, { x: 865, y: 845, rx: 200, ry: 50 },
    { x: 110, y: 420, rx: 120, ry: 32 }, { x: 895, y: 380, rx: 128, ry: 34 },
  ];
  return (
    <section className="world-zone zone-royal" style={{ top: "525vh", height: "150vh" }}>
      <CombWall id="royal" base="#4a2c14" cell="#63401e" stroke="#2e1a09" shaft="#160b04"
        highlights={cellHighlights(61, ["#e8d9a8", "#8a642f", "#f5e9c4"], 18)} />
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" className="zone-overlay" aria-hidden="true">
        <defs>
          <radialGradient id="jelly-grad">
            <stop offset="0%" stopColor="#fff8e0" />
            <stop offset="60%" stopColor="#f2dfae" />
            <stop offset="100%" stopColor="#d9b96a" />
          </radialGradient>
          <radialGradient id="queen-spill">
            <stop offset="0%" stopColor="#ffcf6e" stopOpacity=".85" />
            <stop offset="100%" stopColor="#ff9d2e" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* pale glowing jelly pools + goblet cells */}
        {pools.map((p, i) => (
          <g key={i} className="jelly-pool" style={{ animationDelay: `${-i * 1.3}s` }}>
            <ellipse cx={p.x} cy={p.y} rx={p.rx} ry={p.ry} fill="url(#jelly-grad)" opacity=".92" />
            <ellipse cx={p.x - p.rx * .3} cy={p.y - p.ry * .35} rx={p.rx * .38} ry={p.ry * .3} fill="#ffffff" opacity=".75" />
          </g>
        ))}
        {[150, 855].map(x => (
          <g key={x}>
            <path d={`M${x - 52} 150 q52 90 104 0 q-14 78 -52 92 q-38 -14 -52 -92 Z`} fill="#8a642f" stroke="#54380f" strokeWidth="5" />
            <ellipse cx={x} cy="152" rx="52" ry="14" fill="url(#jelly-grad)" />
          </g>
        ))}
        {/* her light spilling up from the chamber below */}
        <ellipse cx="500" cy="1020" rx="430" ry="300" fill="url(#queen-spill)" />
      </svg>
      <BeeSilhouette style={{ left: "14%", top: "30%", width: "2.5rem", animationDelay: "-4s" }} tone="#0f0702" />
      <BeeSilhouette style={{ left: "82%", top: "52%", width: "2.5rem", animationDelay: "-11s" }} flip tone="#0f0702" />
    </section>
  );
}

function QueenChamberZone({ queenState }: { queenState: QueenState }) {
  return (
    <section className="world-zone zone-queen" style={{ top: "590vh", height: "110vh" }}>
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="chamber-glow" cx=".5" cy=".62" r=".72">
            <stop offset="0%" stopColor="#8a5518" />
            <stop offset="42%" stopColor="#4d2c10" />
            <stop offset="100%" stopColor="#170b04" />
          </radialGradient>
          <pattern id="comb-queen" width="58" height="102" patternUnits="userSpaceOnUse">
            <rect width="58" height="102" fill="#3c2410" />
            {[[0, 0], [58, 0], [29, 51], [0, 102], [58, 102]].map(([x, y], i) => (
              <polygon key={i} points="0,-34 29,-17 29,17 0,34 -29,17 -29,-17"
                transform={`translate(${x} ${y})`} fill="#54350f" stroke="#241207" strokeWidth="4" />
            ))}
          </pattern>
        </defs>
        <rect width="1000" height="1000" fill="url(#comb-queen)" />
        <rect width="1000" height="1000" fill="url(#chamber-glow)" opacity=".88" />
        {/* cathedral arch of comb framing the throne */}
        <path d="M500 60 Q850 210 845 620 L845 1000 L155 1000 L155 620 Q150 210 500 60 Z"
          fill="none" stroke="#ffb84d" strokeWidth="7" opacity=".55" />
        <path d="M500 110 Q800 250 795 620 L795 1000 L205 1000 L205 620 Q200 250 500 110 Z"
          fill="none" stroke="#e8942e" strokeWidth="4" opacity=".35" />
        {/* wax pillars */}
        {[120, 880].map(x => (
          <g key={x}>
            <path d={`M${x - 34} 1000 L${x - 26} 420 Q${x} 380 ${x + 26} 420 L${x + 34} 1000 Z`} fill="#6b4722" />
            <path d={`M${x - 12} 1000 L${x - 8} 470`} stroke="#ffb84d" strokeWidth="6" opacity=".5" />
          </g>
        ))}
        {/* throne dais */}
        <ellipse cx="500" cy="935" rx="330" ry="66" fill="#54350f" />
        <ellipse cx="500" cy="918" rx="262" ry="50" fill="#7a4c1e" />
        <ellipse cx="500" cy="905" rx="196" ry="38" fill="#a86a24" />
        <ellipse cx="500" cy="898" rx="140" ry="26" fill="#e8b45e" opacity=".85" />
      </svg>
      <div className="world-queen">
        <QueenBee state={queenState} />
        {queenState === "glimpse" && <span className="queen-veil" />}
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ world */

export function HiveWorld({ cameraDepth, depth, perfect, reduced, transitionMs }: {
  /** Where the camera is pointed (held during review, released on travel). */
  cameraDepth: number;
  /** True game depth — drives darkness, rays, and the queen's state. */
  depth: number;
  perfect: boolean;
  reduced: boolean;
  transitionMs: number;
}) {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const queenState: QueenState = perfect ? "perfect" : depth >= QUEEN_DEPTH ? "revealed" : "glimpse";
  const darkness = Math.min(1, Math.max(0, cameraDepth / 21));
  const rays = Math.max(0, 1 - cameraDepth / 7);

  return (
    <div className={`hive-world${paused ? " world-paused" : ""}`} aria-hidden="true">
      <div
        className="world-track"
        style={{
          transform: `translate3d(0, ${-cameraOffsetVh(cameraDepth)}vh, 0)`,
          transitionDuration: reduced ? "0ms" : `${transitionMs}ms`,
        }}
      >
        <SkyZone />
        <TreeZone />
        <OuterCombZone />
        <HoneyZone />
        <BroodZone />
        <RoyalJellyZone />
        <QueenChamberZone queenState={queenState} />
        {/* handwritten annotations pinned along the way down */}
        {markers.map((marker, index) => (
          <span
            key={marker.depth}
            className={`world-marker ${index % 2 ? "right" : "left"}`}
            style={{ top: `${cameraOffsetVh(marker.depth) + 66}vh` }}
          >
            <i />{marker.text}
          </span>
        ))}
      </div>
      {/* god rays near the surface, gone once you're inside */}
      <div className="world-rays" style={{ opacity: rays }} />
      {/* darkness closes in with depth; amber rim light stays alive */}
      <div className="world-vignette" style={{ opacity: .25 + darkness * .75 }} />
    </div>
  );
}

/**
 * For players who didn't reach her: her glow and crown peek from the bottom
 * edge of the results screen — the chamber is still down there, below you.
 */
export function QueenBelowHint() {
  return (
    <div className="queen-below" aria-hidden="true">
      <QueenBee state="glimpse" attendants={false} className="queen-below-bee" />
    </div>
  );
}

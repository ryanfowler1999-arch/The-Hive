"use client";

// ===== Hive ads (Build D: Google AdSense) =================================
// One component for both ad slots. Placement/gating lives in app/page.tsx
// and is unchanged from the house-ad era:
//   - "interstitial": post-Q4 review screen only, dismissible, and only
//     while !board.premium. Never during a timed question.
//   - "results": results screen only, only while !board.premium.
// Premium players never mount this component, so they never load the
// AdSense script at all.
//
// Behavior by configuration (see docs-adsense.md):
//   - Client id + this slot's id set  -> AdSense unit (labeled "Ad").
//   - Anything missing/invalid        -> the original house promo, per
//     slot: one slot can be live on AdSense while the other still shows
//     the house promo.
// NEXT_PUBLIC_* values are inlined at build time; changing them in Vercel
// requires a redeploy.

import Script from "next/script";
import { useEffect, useRef } from "react";
import { parseAdsenseSlotId, resolveAdsenseClientId } from "./ads-config";

declare global {
  interface Window {
    adsbygoogle?: Record<string, unknown>[];
  }
}

const CLIENT_ID = resolveAdsenseClientId(process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID);
const SLOT_IDS = {
  results: parseAdsenseSlotId(process.env.NEXT_PUBLIC_ADSENSE_SLOT_RESULTS),
  interstitial: parseAdsenseSlotId(process.env.NEXT_PUBLIC_ADSENSE_SLOT_INTERSTITIAL),
} as const;

// Set once the AdSense script has loaded in this page session, so a slot
// mounting later (e.g. results after the interstitial) can push at once
// instead of waiting for a script load that already happened.
let adsenseScriptReady = false;

export function AdSlot({ slot }: { slot: "results" | "interstitial" }) {
  const insRef = useRef<HTMLModElement>(null);
  const pushedRef = useRef(false);
  const slotId = SLOT_IDS[slot];

  // Push exactly once per mounted unit. The ref guards rerenders and
  // React StrictMode double-effects; the status check guards a unit
  // Google already filled. Extra pushes are what make adsbygoogle throw
  // "already have ads in them", so both guards matter.
  function pushAd() {
    const ins = insRef.current;
    if (pushedRef.current || !ins || ins.dataset.adsbygoogleStatus) return;
    pushedRef.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Queue already full / unit already handled: leave the unit as-is
      // rather than surfacing an error into the game.
    }
  }

  useEffect(() => {
    // Script already loaded by an earlier slot this session: fill now.
    // Otherwise Script's onReady below pushes when it finishes loading.
    if (adsenseScriptReady) pushAd();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!CLIENT_ID || !slotId) {
    // Unconfigured (or this slot not created yet): original house promo.
    return (
      <aside className={`house-ad ${slot}`} aria-label="Advertisement">
        <span className="ad-label">Ad</span>
        <p><strong>🐝 Go Premium — $5 once.</strong> Remove ads, unlock the archive and unlimited practice.</p>
      </aside>
    );
  }

  return (
    <>
      {/* next/script dedupes by id, so the two slots share one script tag
          and dismissing/remounting a slot never loads it twice. */}
      <Script
        id="hive-adsense-script"
        async
        src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT_ID}`}
        crossOrigin="anonymous"
        strategy="afterInteractive"
        onReady={() => {
          adsenseScriptReady = true;
          pushAd();
        }}
      />
      <aside className={`house-ad adsense-ad ${slot}`} aria-label="Advertisement">
        <span className="ad-label">Ad</span>
        <ins
          ref={insRef}
          className="adsbygoogle"
          style={{ display: "block" }}
          data-ad-client={CLIENT_ID}
          data-ad-slot={slotId}
          data-ad-format="auto"
          data-full-width-responsive="true"
        />
      </aside>
    </>
  );
}
// ===== end Hive ads (Build D) ==============================================

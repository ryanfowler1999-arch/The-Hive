"use client";

// ===== Hive ads (Build D: Google AdSense) =================================
// One component for both ad slots. Placement/gating lives in app/page.tsx
// and is unchanged from the house-ad era:
//   - "interstitial": post-Q4 review screen only, dismissible, and only
//     while !board.premium. Never during a timed question.
//   - "results": results screen only, only while !board.premium.
// Premium players never mount this component, so no ad unit ever
// renders for them. (The adsbygoogle.js loader itself lives in the
// root layout for Google's code-snippet site verification; without a
// unit pushed here it displays nothing and Auto ads stay off.)
//
// Behavior by configuration (see docs-adsense.md):
//   - Client id + this slot's id set  -> AdSense unit (labeled "Ad").
//   - Anything missing/invalid        -> the original house promo, per
//     slot: one slot can be live on AdSense while the other still shows
//     the house promo.
// NEXT_PUBLIC_* values are inlined at build time; changing them in Vercel
// requires a redeploy.

import { useEffect, useRef } from "react";
import { parseAdsenseSlotId, resolveAdsenseClientId } from "./ads-config";
import { premiumEnabled } from "./premium-config";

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
    // The loader script is in the root layout head; pushing before it
    // finishes loading just queues the unit in window.adsbygoogle,
    // which Google drains on load. Only push when this slot is live.
    if (CLIENT_ID && slotId) pushAd();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!CLIENT_ID || !slotId) {
    // Unconfigured (or this slot not created yet): original house promo.
    return (
    <aside className={`house-ad ${slot}`} aria-label="Advertisement">
        <span className="ad-label">Ad</span>
        {premiumEnabled
          ? <p><strong>🐝 Go Premium — $5 once.</strong> Remove ads, unlock the archive and unlimited practice.</p>
          : <p><strong>🐝 Enjoying the hive?</strong> A new board lands every midnight Central — challenge a friend to this one.</p>}
      </aside>
    );
  }

  return (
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
  );
}
// ===== end Hive ads (Build D) ==============================================

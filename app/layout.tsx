import type { Metadata } from "next";
import Script from "next/script";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
// ===== Hive ads (Build D: AdSense) ========================================
// Active whenever a client id resolves (env override or Ryan's default
// publisher id in app/ads-config.ts):
//   - a google-adsense-account meta tag, and
//   - the adsbygoogle.js loader script in the head — Google's
//     code-snippet site-ownership verification looks for this exact
//     script tag, so it must render even before any ad-unit slot ids
//     exist. The script alone shows no ads and does not enable Auto
//     ads (no enable_page_level_ads); units only render from
//     app/ads.tsx once slot ids are set, house promos until then, and
//   - a Consent Mode v2 default-denied stub (EEA/UK/CH only, sets no
//     cookies, loads nothing) that must run before the AdSense script.
//     It is not a CMP — see docs-adsense.md.
import { adsenseScriptSrc, consentDefaultScript, resolveAdsenseClientId } from "./ads-config";

const adsenseClientId = resolveAdsenseClientId(process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID);

export function generateMetadata(): Metadata {
  return {
    metadataBase: new URL("https://thehivemind.me"),
    title: "The Hive Mind | Think Like the Hive",
    description: "A daily consensus guessing game. Can you think like everyone else and reach the queen?",
    openGraph: { title: "The Hive Mind | Think Like the Hive", description: "Seven prompts, twenty seconds each. Guess the most common answer, descend through the hive, reach the queen.", type: "website", url: "https://thehivemind.me", siteName: "The Hive Mind" },
    twitter: { card: "summary", title: "The Hive Mind | Think Like the Hive", description: "A daily consensus guessing game. Can you think like everyone else?" },
    ...(adsenseClientId
      ? { other: { "google-adsense-account": adsenseClientId } }
      : {}),
  };
}
// ===== end Hive ads (Build D) ==============================================

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Hive ads (Build D): consent defaults before any ad script. */}
        {adsenseClientId && (
          <Script
            id="hive-consent-default"
            strategy="beforeInteractive"
            dangerouslySetInnerHTML={{ __html: consentDefaultScript() }}
          />
        )}
        {/* AdSense loader for code-snippet verification. A plain async
            script element (React hoists it into the head) so the
            server-rendered HTML contains the literal script tag
            Google's verifier looks for — next/script would only emit
            a preload + JS injection, which failed verification. */}
        {adsenseClientId && (
          <script
            async
            src={adsenseScriptSrc(adsenseClientId)}
            crossOrigin="anonymous"
          />
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [ { "@type": "WebSite", name: "The Hive Mind", url: "https://thehivemind.me", description: "A daily consensus guessing game." }, { "@type": "VideoGame", name: "The Hive Mind", url: "https://thehivemind.me", genre: "Puzzle", gamePlatform: "Web browser", applicationCategory: "Game", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } } ] }) }} />
        {children}
        {/* Vercel Web Analytics: privacy-friendly, cookieless,
            aggregate page views only. No keys needed; enable
            Web Analytics in the Vercel project dashboard. */}
        <Analytics />
      </body>
    </html>
  );
}

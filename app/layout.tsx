import type { Metadata } from "next";
import Script from "next/script";
import "./globals.css";
// ===== Hive ads (Build D: AdSense) ========================================
// Only active when NEXT_PUBLIC_ADSENSE_CLIENT_ID is set (valid ca-pub-…):
//   - a google-adsense-account meta tag, one of Google's site-ownership
//     verification methods during AdSense site review, and
//   - a Consent Mode v2 default-denied stub (EEA/UK/CH only, sets no
//     cookies, loads nothing) that must run before the AdSense script in
//     app/ads.tsx. It is not a CMP — see docs-adsense.md.
// Unconfigured, the layout renders exactly as before.
import { consentDefaultScript, resolveAdsenseClientId } from "./ads-config";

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
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": [ { "@type": "WebSite", name: "The Hive Mind", url: "https://thehivemind.me", description: "A daily consensus guessing game." }, { "@type": "VideoGame", name: "The Hive Mind", url: "https://thehivemind.me", genre: "Puzzle", gamePlatform: "Web browser", applicationCategory: "Game", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } } ] }) }} />
        {children}
      </body>
    </html>
  );
}

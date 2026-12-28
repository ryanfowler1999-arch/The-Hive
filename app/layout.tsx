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
import { consentDefaultScript, parseAdsenseClientId } from "./ads-config";

const adsenseClientId = parseAdsenseClientId(process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID);

export function generateMetadata(): Metadata {
  return {
    title: "The Hive Mind | Think Like the Hive",
    description: "A daily consensus guessing game. Can you think like everyone else and reach the queen?",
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
        {children}
      </body>
    </html>
  );
}

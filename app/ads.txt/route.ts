// ===== Hive ads (Build D: Google AdSense) =================================
// Serves /ads.txt (authorized digital sellers) derived from
// NEXT_PUBLIC_ADSENSE_CLIENT_ID:
//   configured   -> "google.com, pub-<digits>, DIRECT, f08c47fec0942fa0"
//   unconfigured -> 404 with a plain explanation (documented in
//                   docs-adsense.md). A 404 is honest here: with no
//                   publisher id there is no authorized seller to list,
//                   and inventing a line would authorize nobody real.
// Ryan can also use this file as the site-ownership verification method
// during AdSense site review. Env changes need a redeploy to take effect
// on Vercel, same as the client bundle.

import { adsTxtLine, resolveAdsenseClientId } from "../ads-config";

export const dynamic = "force-dynamic";

export function GET() {
  const clientId = resolveAdsenseClientId(process.env.NEXT_PUBLIC_ADSENSE_CLIENT_ID);
  if (!clientId) {
    return new Response(
      "AdSense is not configured for this site yet: " +
        "NEXT_PUBLIC_ADSENSE_CLIENT_ID is unset, so there is no authorized " +
        "seller to list. See docs-adsense.md.\n",
      {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8" },
      },
    );
  }
  return new Response(`${adsTxtLine(clientId)}\n`, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
// ===== end Hive ads (Build D) ==============================================

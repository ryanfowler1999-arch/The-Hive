import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy | The Hive Mind" };

export default function Privacy() {
  return (
    <main className="shell legal">
      <h1>Privacy Policy</h1>
      <p><em>Last updated December 29, 2026.</em></p>
      <p>The Hive Mind (thehivemind.me) is a daily guessing game. We collect as little as possible:</p>
      <h2>Cookies</h2>
      <ul>
        <li><strong>Game progress cookie</strong> — remembers today&apos;s guesses so you get one play per day. It expires at midnight Central and contains only your guesses for the current board, signed so it can&apos;t be tampered with.</li>
        <li><strong>Archive/practice cookies</strong> (premium players) — same idea for those modes, expiring after a week.</li>
        <li><strong>Premium cookie</strong> — if you buy Hive Premium, a signed cookie marks this browser as premium so ads stay off and archive/practice stay unlocked. It contains no personal information.</li>
        <li><strong>Advertising cookies (third-party)</strong> — when Google AdSense ads are enabled on the free game, Google and its partners may set cookies or use similar technologies (such as device identifiers) to serve, personalize, and measure ads, including ads based on your visits to this and other websites. Premium players are not shown ads and the AdSense script does not load for them. See the Advertising section below for how to control this.</li>
      </ul>
      <p>There are no accounts and no passwords. Clearing cookies resets your progress and, for premium, removes premium from that browser.</p>
      <h2>Payments</h2>
      <p>Premium purchases are processed by Stripe. Card details go directly to Stripe and never touch our servers. We receive confirmation that a checkout session was paid; we do not store your name, email, or card information. See Stripe&apos;s privacy policy for how they handle payment data.</p>
      <h2>Advertising</h2>
      <p>The free game may show ads, always labeled &quot;Ad&quot; and never during a timed question. House promotions for our own projects set no tracking cookies. The free game may also show ads served by <strong>Google AdSense</strong>:</p>
      <ul>
        <li>Third-party vendors, including Google, use cookies to serve ads based on your prior visits to this website and/or other websites.</li>
        <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visit to this site and/or other sites on the internet.</li>
        <li>You can opt out of personalized advertising by visiting <a href="https://adssettings.google.com" target="_blank" rel="noreferrer">Google Ads Settings</a>, and learn how Google uses data from sites that use its services at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noreferrer">policies.google.com/technologies/partner-sites</a>. You can also block or delete cookies in your browser settings; the game still works, though ads may become less relevant or stop filling.</li>
        <li><strong>EEA, UK, and Switzerland:</strong> where required, ads are served only in line with the consent choices collected through Google&apos;s Privacy &amp; messaging consent tool (or another certified consent management platform). Consent defaults to denied for advertising storage, ad user data, and ad personalization until you make a choice, and you can change or withdraw that choice through the consent message. If you decline, you may see non-personalized or limited ads, or none.</li>
        <li>Hive Premium removes ads entirely: for premium players the AdSense script is not loaded and no advertising cookies are set by us.</li>
      </ul>
      <h2>Analytics</h2>
      <p>We use <strong>Vercel Web Analytics</strong> for aggregate page-view counts. It is cookieless, does not track you across sites, and does not collect personal information — it tells us how many people visited, not who. The only other third-party script the free game may load is Google AdSense, described above.</p>
      <h2>Survey data</h2>
      <p>Some boards use published ProtoQA survey responses (CC BY 4.0). Other boards use estimated answer distributions. Your individual guesses are not published.</p>
      <h2>Contact</h2>
      <p>Questions about this policy: contact the site owner through thehivemind.me.</p>
      <p><a href="/">← Back to the hive</a></p>
    </main>
  );
}

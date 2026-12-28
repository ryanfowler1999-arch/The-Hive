import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy | The Hive Mind" };

export default function Privacy() {
  return (
    <main className="shell legal">
      <h1>Privacy Policy</h1>
      <p><em>Last updated December 28, 2026.</em></p>
      <p>The Hive Mind (thehivemind.me) is a daily guessing game. We collect as little as possible:</p>
      <h2>Cookies</h2>
      <ul>
        <li><strong>Game progress cookie</strong> — remembers today&apos;s guesses so you get one play per day. It expires at midnight Central and contains only your guesses for the current board, signed so it can&apos;t be tampered with.</li>
        <li><strong>Archive/practice cookies</strong> (premium players) — same idea for those modes, expiring after a week.</li>
        <li><strong>Premium cookie</strong> — if you buy Hive Premium, a signed cookie marks this browser as premium so ads stay off and archive/practice stay unlocked. It contains no personal information.</li>
      </ul>
      <p>There are no accounts and no passwords. Clearing cookies resets your progress and, for premium, removes premium from that browser.</p>
      <h2>Payments</h2>
      <p>Premium purchases are processed by Stripe. Card details go directly to Stripe and never touch our servers. We receive confirmation that a checkout session was paid; we do not store your name, email, or card information. See Stripe&apos;s privacy policy for how they handle payment data.</p>
      <h2>Advertising</h2>
      <p>The free game may show ads. House promotions for our own projects are labeled &quot;Ad&quot; and set no tracking cookies. If we add a third-party ad network (such as Google AdSense) in the future, this policy will be updated first, and that network may use cookies to serve and measure ads.</p>
      <h2>Analytics</h2>
      <p>We currently run no analytics or tracking scripts. If that changes, this page will say what is collected before it goes live.</p>
      <h2>Survey data</h2>
      <p>Some boards use published ProtoQA survey responses (CC BY 4.0). Other boards use estimated answer distributions. Your individual guesses are not published.</p>
      <h2>Contact</h2>
      <p>Questions about this policy: contact the site owner through thehivemind.me.</p>
      <p><a href="/">← Back to the hive</a></p>
    </main>
  );
}

import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms | The Hive Mind" };

export default function Terms() {
  return (
    <main className="shell legal">
      <h1>Terms of Use</h1>
      <p><em>Last updated December 28, 2026.</em></p>
      <h2>The game</h2>
      <p>The Hive Mind is a free daily game: seven prompts, one play per day, a new board at midnight Central. Answer rankings come from published survey data and estimated distributions; they are for entertainment and may not match what any particular group would say.</p>
      <h2>Hive Premium</h2>
      <p>Hive Premium is a one-time $5 payment that removes ads and unlocks archive and unlimited practice modes in the browser where the purchase was completed. Premium is stored as a cookie, not an account: clearing cookies, switching browsers, or switching devices will remove it, and we cannot restore it without proof of purchase. If you lose premium access, contact us with your Stripe receipt.</p>
      <p>Payments are processed by Stripe. Refund requests within 14 days of purchase will be honored — contact us with your receipt.</p>
      <h2>Fair play</h2>
      <p>One daily play per person. Don&apos;t automate guesses, scrape answer data, or interfere with the service. We may change prompts, scoring, or features at any time.</p>
      <h2>Liability</h2>
      <p>The game is provided &quot;as is&quot; without warranties. To the extent permitted by law, we are not liable for damages arising from use of the site.</p>
      <p><a href="/">← Back to the hive</a></p>
    </main>
  );
}

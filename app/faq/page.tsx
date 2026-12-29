import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "../site-chrome";

export const metadata: Metadata = {
  title: "FAQ | The Hive Mind",
  description: "Reset time, streaks, scoring, estimated vs survey data, premium, ads, and privacy — answered.",
  openGraph: { title: "The Hive Mind FAQ", description: "Everything players ask about the daily consensus game.", type: "website" },
};

const faqs: [string, React.ReactNode][] = [
  ["When does the board reset?", "At midnight Central Time (America/Chicago), every day. Everyone plays the same seven prompts until then. If you're in another timezone, your new board may arrive in the evening or early morning — the countdown on the results screen shows exactly when."],
  ["How do streaks work?", "Your streak counts consecutive days you've completed the daily board. It's stored in your browser, so playing on a second device starts a separate streak there. Missing a day resets the count, but nothing else is lost — your depth history and best runs stay yours."],
  ["Why did my answer score that?", "Each prompt has a ranked set of recorded answers. The top answer is Hive-Minded (50 points, +3 depth), the next group is Common Thought (34, +2), remaining recorded answers are In the Same Field (18, +1), and anything unmatched — or a timeout — is Wrong Hive (0, +0). The results breakdown shows the full ranking and percentages for every prompt, so you can see exactly where your answer landed."],
  ["My answer was basically right. Why didn't it match?", "Matching forgives plurals, verb forms, aliases, nicknames, and small typos. It doesn't merge different ideas: \"oatmeal\" and \"oats\" are close enough to count, but a specific brand and a generic category only match if that pairing is recorded. If you think an answer should have counted, tell us via the GitHub repo linked on the About page — alias lists improve from exactly this feedback."],
  ["Are the percentages real survey data?", "Some are, and we're explicit about which. Boards built from the published ProtoQA crowdsourced dataset show real survey response shares. Other boards use estimated distributions — modeled and hand-checked to reflect how a broad audience would likely split. As more people play, the plan is to blend real player distributions in, so the numbers increasingly come from the hive itself."],
  ["What is Hive Premium?", "A one-time $5 upgrade: no ads, access to the archive of past boards, and unlimited practice mode. There are no accounts — premium is a signed cookie in your browser, set after Stripe confirms payment."],
  ["I paid for Premium but it's gone. What happened?", "Because premium lives in a cookie, clearing cookies, switching browsers, or using a new device removes it from that browser. Keep your Stripe receipt; contact us through the GitHub repo with the receipt details and we'll help restore it. This tradeoff is deliberate: no accounts means no passwords and no personal data stored."],
  ["Why are there ads?", "Ads and Premium keep the daily game free. Ads are always labeled, never appear during a timed question, and are limited to the results screen and one break after the fourth question. Premium removes them entirely and the ad script doesn't even load."],
  ["What data do you collect?", "As little as possible: cookies for today's progress, streaks, and premium status. No accounts, no cross-site tracking by us; cookieless aggregate page-view counts via Vercel Web Analytics. If Google AdSense ads are enabled on the free game, Google may use advertising cookies — the Privacy Policy explains this and how to control it."],
  ["Can I suggest a question?", "Yes — good prompts are the lifeblood of the hive. The best ones have several defensible answers and no single runaway winner: celebrities, sports, pop culture, and everyday life all work. Open an issue on the GitHub repo (linked from About) with your prompt and the answers you expect."],
  ["Can I play more than once a day?", "The scored daily board is once per day for everyone. Premium players can replay past boards in the archive and play unlimited practice boards anytime, neither of which affects the daily streak."],
];

export default function Faq() {
  const jsonLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: faqs.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: typeof a === "string" ? a : "" } })),
  };
  return (
    <ContentPage eyebrow="FAQ" title="Questions from the hive." intro="Reset times, streaks, scoring, data honesty, premium, and ads — the things players actually ask.">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {faqs.map(([q, a]) => (
        <section key={q}><h2>{q}</h2><p>{a}</p></section>
      ))}
      <p><Link href="/">Play today&apos;s board →</Link> · <Link href="/how-to-play">How to play</Link> · <Link href="/about">About</Link></p>
    </ContentPage>
  );
}

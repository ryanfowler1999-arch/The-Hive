import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "../site-chrome";

export const metadata: Metadata = {
  title: "About | The Hive Mind",
  description: "What The Hive Mind is, how consensus scoring works, and who made this daily guessing game.",
  openGraph: { title: "About The Hive Mind", description: "A daily consensus guessing game: think like everyone else, descend through the hive, reach the queen.", type: "website" },
};

export default function About() {
  return (
    <ContentPage eyebrow="About" title="Think like the hive." intro="The Hive Mind is a free daily consensus guessing game. Seven prompts, twenty seconds each, one goal: give the answer most people would give, descend through the hive, and reach the queen.">
      <h2>How it works</h2>
      <p>Most trivia games reward knowing the right answer. The Hive Mind rewards knowing the <em>common</em> answer. Each prompt — a celebrity chef people actually cook from, a sport that&apos;s harder than it looks on TV, something every streaming service does that annoys people — has a ranked set of responses. The top answer earns the most points and the deepest descent. Rarer answers earn less. An answer nobody else gave earns nothing, and the hive holds still.</p>
      <p>Everyone gets the same board each day, and a new board arrives at <strong>midnight Central</strong>. One scored play per day keeps results comparable and streaks meaningful. After your seventh answer you see the full breakdown: where your guesses landed, how the hive split, and how deep you got. Reach depth 15 and you enter the Queen&apos;s Chamber.</p>
      <h2>Where the answers come from</h2>
      <p>We&apos;re honest about this because the game only works if you trust the rankings. Some boards are built from published survey responses in the <a href="https://github.com/iesl/protoqa-data" target="_blank" rel="noreferrer">ProtoQA</a> dataset (CC BY 4.0), a crowdsourced collection of prototypical answers. Other boards use carefully estimated answer distributions — modeled the way a survey would likely split, then hand-checked — covering celebrities, sports, pop culture, and everyday life. Estimated boards are labeled in our data, and the long-term plan is to blend in real player distributions as the hive grows, so percentages increasingly reflect what players actually said.</p>
      <h2>Who made it</h2>
      <p>The Hive Mind was built by Ryan Fowler, an aerospace engineering student in College Station, Texas, who wanted a daily game about shared culture rather than obscure facts — and a queen worth descending for. It&apos;s an independent project, made in spare hours between classes.</p>
      <h2>Free, premium, and ads</h2>
      <p>The daily game is free. Free play may show clearly labeled ads, never during a timed question. <strong>Hive Premium</strong> is a one-time $5 upgrade that removes ads and unlocks the archive of past boards plus unlimited practice. No accounts, no passwords — premium lives in a signed cookie in your browser.</p>
      <h2>Contact</h2>
      <p>Questions, bug reports, or a prompt you think the hive needs? The project lives on GitHub at <a href="https://github.com/ryanfowler1999-arch/The-Hive" target="_blank" rel="noreferrer">github.com/ryanfowler1999-arch/The-Hive</a> — open an issue there and it will be seen.</p>
      <p><Link href="/">Play today&apos;s board →</Link> · <Link href="/how-to-play">How to play</Link> · <Link href="/faq">FAQ</Link></p>
    </ContentPage>
  );
}

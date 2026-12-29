import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "../site-chrome";

export const metadata: Metadata = {
  title: "How to Play | The Hive Mind",
  description: "Rules, scoring tiers, depth, and tips for thinking like the hive in the daily consensus game.",
  openGraph: { title: "How to Play The Hive Mind", description: "Seven prompts, twenty seconds each. Guess the most common answer and descend to the queen.", type: "website" },
};

export default function HowToPlay() {
  return (
    <ContentPage eyebrow="How to Play" title="Guess what everyone else will say." intro="Seven prompts. Twenty seconds each. The most common answer wins — and every answer moves you down through the hive toward the queen.">
      <h2>The basics</h2>
      <ol>
        <li>Press start and read the prompt. The 20-second timer starts when the question appears.</li>
        <li>Type the answer you think <strong>most people</strong> would give — not your favorite, not the cleverest. The hive&apos;s answer.</li>
        <li>You get an instant verdict, then the camera descends before the next chamber. After seven questions, the full answer breakdown is revealed.</li>
        <li>One scored play per day. A new board arrives at <strong>midnight Central</strong>.</li>
      </ol>
      <h2>Scoring and depth</h2>
      <table className="content-table">
        <thead><tr><th>Verdict</th><th>Meaning</th><th>Points</th><th>Depth</th></tr></thead>
        <tbody>
          <tr><td>🐝 Hive-Minded</td><td>The top answer</td><td>50</td><td>+3 — descends a lot</td></tr>
          <tr><td>Common Thought</td><td>The next most common answers</td><td>34</td><td>+2 — descends</td></tr>
          <tr><td>In the Same Field</td><td>Recorded, but rarer</td><td>18</td><td>+1 — descends a little</td></tr>
          <tr><td>Wrong Hive</td><td>No match, or time ran out</td><td>0</td><td>+0 — the hive holds still</td></tr>
        </tbody>
      </table>
      <p>Depth never goes backwards. Any matched answer moves you down; a completely wrong answer simply doesn&apos;t move you. Maximum depth is 21. Reach <strong>depth 15</strong> to enter the Queen&apos;s Chamber — roughly three top answers and three common ones, or a steadier run with no misses. A perfect game (all seven Hive-Minded) earns a full audience with the queen.</p>
      <h2>Fair matching</h2>
      <p>Answers are matched generously so spelling doesn&apos;t beat thinking: plurals, verb forms, common aliases and nicknames, and small typos are forgiven (&ldquo;light bulb&rdquo; matches &ldquo;light bulbs&rdquo;). If your answer is a recognizable form of a recorded response, it counts. What doesn&apos;t count is a different idea — the hive is forgiving about letters, not about concepts.</p>
      <h2>Tips for thinking like the hive</h2>
      <ul>
        <li><strong>Answer twice.</strong> Notice your first instinct, then ask what the median stranger would type in twenty seconds.</li>
        <li><strong>Favor the famous.</strong> The celebrity, team, or brand with the biggest cultural footprint usually leads its category.</li>
        <li><strong>Childhood defaults win.</strong> School, family meals, and playground rules are shared by almost everyone.</li>
        <li><strong>Easy to spell beats precise.</strong> Under a timer, people type the short, familiar version.</li>
        <li><strong>Read the breakdown.</strong> Every miss teaches you where your map of the crowd is off. That&apos;s tomorrow&apos;s edge.</li>
      </ul>
      <h2>Premium, archive, and practice</h2>
      <p>Hive Premium ($5, one time) removes ads and unlocks two extra modes: the <strong>archive</strong>, where you can replay past daily boards, and <strong>unlimited practice</strong>, random boards that never touch your streak or daily result. Premium is stored in a signed cookie — no account needed. See the <Link href="/archive-info">archive page</Link> and <Link href="/faq">FAQ</Link> for details.</p>
      <p><Link href="/">Play today&apos;s board →</Link></p>
    </ContentPage>
  );
}

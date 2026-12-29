import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "../site-chrome";

export const metadata: Metadata = {
  title: "Archive & Daily Answers | The Hive Mind",
  description: "How past Hive Mind boards work, what the premium archive unlocks, and why today's answers stay secret until you play.",
  openGraph: { title: "The Hive Mind Archive", description: "Replay past daily boards and see how the hive answered.", type: "website" },
};

export default function ArchiveInfo() {
  return (
    <ContentPage eyebrow="Archive" title="Past boards, kept in the comb." intro="Every daily board is preserved. Premium players can replay them; everyone can learn how daily answers work — without spoiling today's game.">
      <h2>Why today's answers aren't listed here</h2>
      <p>A consensus game only works if you answer before you see the rankings. Publishing today&apos;s top answers would turn thinking-like-the-hive into copying-the-hive, so the breakdown for a board is revealed to you only after you finish it, and public discussion of a board waits until it has rotated out at midnight Central. If you&apos;re sharing results, share your depth and verdict pattern — not the answers — until tomorrow.</p>
      <h2>What the archive is</h2>
      <p>The archive holds past daily boards by date. Premium players can open any previous day, play its seven prompts under the same 20-second timer, and see the full answer breakdown at the end — the same experience as the original day, minus the streak stakes. It&apos;s the best way to settle &ldquo;I would have reached the queen yesterday&rdquo; arguments, and to practice categories you&apos;re weak in: sports, celebrities, food, everyday life.</p>
      <h2>Practice mode</h2>
      <p>Premium also unlocks unlimited practice: random boards drawn from the full collection, playable back-to-back. Practice never touches your daily result or streak, so it&apos;s safe for warm-ups, rematches, and teaching a friend how the game works before their first real board.</p>
      <h2>How boards are made</h2>
      <p>Boards rotate from a curated collection spanning everyday life, celebrities, sports, movies and TV, music, games, and current culture. Some use published ProtoQA survey responses; others use estimated distributions that are hand-checked for fairness. Difficulty ramps across the seven chambers, and top answers are deliberately not runaways — usually claiming roughly a fifth to a third of the hive — so every board stays arguable. Read more on the <Link href="/about">About page</Link>.</p>
      <h2>Unlocking it</h2>
      <p>Hive Premium is a one-time $5 purchase from the game page: ads off, archive open, practice unlimited, no account required. Details and the cookie caveat are in the <Link href="/faq">FAQ</Link>.</p>
      <p><Link href="/">Play today&apos;s board →</Link> · <Link href="/articles">Read the articles</Link></p>
    </ContentPage>
  );
}

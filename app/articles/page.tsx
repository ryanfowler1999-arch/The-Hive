import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage } from "../site-chrome";
import { articles } from "./articles";

export const metadata: Metadata = {
  title: "Articles | The Hive Mind",
  description: "Essays on consensus, focal points, daily-game streaks, and the queen — the thinking behind The Hive Mind.",
  openGraph: { title: "The Hive Mind Articles", description: "The psychology and design behind the daily consensus game.", type: "website" },
};

export default function ArticlesIndex() {
  return (
    <ContentPage eyebrow="Articles" title="Notes from inside the hive." intro="Short essays on why consensus is fun, how daily games earn their streaks, and what the queen is really measuring.">
      <div className="article-list">
        {articles.map((a) => (
          <article key={a.slug} className="article-card">
            <p className="content-eyebrow">{a.date} · {a.minutes} min read</p>
            <h2><Link href={`/articles/${a.slug}`}>{a.title}</Link></h2>
            <p>{a.description}</p>
            <p><Link href={`/articles/${a.slug}`}>Read →</Link></p>
          </article>
        ))}
      </div>
    </ContentPage>
  );
}

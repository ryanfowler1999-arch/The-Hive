import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentPage } from "../../site-chrome";
import { articleBySlug, articles } from "../articles";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) return {};
  return {
    title: `${article.title} | The Hive Mind`,
    description: article.description,
    openGraph: { title: article.title, description: article.description, type: "article", publishedTime: article.date },
  };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = articleBySlug(slug);
  if (!article) notFound();
  const others = articles.filter((a) => a.slug !== slug);
  const jsonLd = {
    "@context": "https://schema.org", "@type": "Article",
    headline: article.title, description: article.description,
    datePublished: article.date,
    author: { "@type": "Person", name: "Ryan Fowler" },
    publisher: { "@type": "Organization", name: "The Hive Mind", url: "https://thehivemind.me" },
    mainEntityOfPage: `https://thehivemind.me/articles/${article.slug}`,
  };
  return (
    <ContentPage eyebrow={`Article · ${article.date} · ${article.minutes} min read`} title={article.title} intro={article.description}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      {article.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paragraphs.map((p, i) => <p key={i}>{p}</p>)}
        </section>
      ))}
      <h2>Keep reading</h2>
      <ul>
        {others.map((a) => (
          <li key={a.slug}><Link href={`/articles/${a.slug}`}>{a.title}</Link></li>
        ))}
      </ul>
      <p><Link href="/">Play today&apos;s board →</Link> · <Link href="/how-to-play">How to play</Link></p>
    </ContentPage>
  );
}

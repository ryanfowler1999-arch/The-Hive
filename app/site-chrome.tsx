import Link from "next/link";

const links = [
  ["/", "Play"],
  ["/how-to-play", "How to Play"],
  ["/about", "About"],
  ["/faq", "FAQ"],
  ["/articles", "Articles"],
  ["/archive-info", "Archive"],
  ["/rush", "Pollen Rush"],
  ["/reverse", "Reverse Hive"],
] as const;

export function SiteNav() {
  return (
    <header className="content-nav">
      <Link className="content-brand" href="/">⬡ The Hive Mind</Link>
      <nav aria-label="Site">
        {links.map(([href, label]) => (
          <Link key={href} href={href}>{label}</Link>
        ))}
      </nav>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="content-footer">
      <span>New board at midnight Central</span>
      <nav aria-label="Footer">
        <Link href="/about">About</Link>
        <Link href="/how-to-play">How to Play</Link>
        <Link href="/faq">FAQ</Link>
        <Link href="/articles">Articles</Link>
        <Link href="/archive-info">Archive</Link>
        <Link href="/privacy">Privacy</Link>
        <Link href="/terms">Terms</Link>
      </nav>
    </footer>
  );
}

export function ContentPage({ eyebrow, title, intro, children }: {
  eyebrow: string; title: string; intro?: string; children: React.ReactNode;
}) {
  return (
    <div className="content-shell">
      <SiteNav />
      <main className="content-main">
        <p className="content-eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {intro && <p className="content-intro">{intro}</p>}
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}

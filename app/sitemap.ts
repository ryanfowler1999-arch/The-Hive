import type { MetadataRoute } from "next";
import { articles } from "./articles/articles";

const base = "https://thehivemind.me";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages: [string, number][] = [
    ["/", 1], ["/how-to-play", 0.9], ["/about", 0.8], ["/faq", 0.8],
    ["/articles", 0.8], ["/rush", 0.8], ["/reverse", 0.8], ["/archive-info", 0.7], ["/privacy", 0.4], ["/terms", 0.4],
  ];
  return [
    ...pages.map(([path, priority]) => ({
      url: `${base}${path}`, changeFrequency: "weekly" as const, priority,
    })),
    ...articles.map((a) => ({
      url: `${base}/articles/${a.slug}`,
      lastModified: new Date(a.date),
      changeFrequency: "monthly" as const, priority: 0.7,
    })),
  ];
}

import { newsArticles } from "@/data/newsData";

// The article page is a client component, so its static params live here.
export function generateStaticParams() {
  return newsArticles.map((article) => ({ id: String(article.id) }));
}

export const dynamicParams = false;

export default function NewsArticleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}

import type { Metadata } from "next";
import { getAllArticles } from "@/lib/mdx";
import { ArticleList } from "@/components/ArticleList";

export const metadata: Metadata = {
  title: "Articles",
  description: "Long-form articles on AI tools, privacy, and careers in the European dev market.",
};

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="mb-10 font-display text-5xl font-bold tracking-tight text-gray-900">
        Articles
      </h1>
      <ArticleList articles={articles} />
    </div>
  );
}

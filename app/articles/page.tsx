import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticles } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Articles",
  description: "Long-form articles on AI tools, privacy, and careers in the European dev market.",
};

export default function ArticlesPage() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <h1 className="mb-12 font-display text-5xl font-bold tracking-tight text-gray-900">
        Articles
      </h1>

      <div className="divide-y divide-gray-100">
        {articles.map((article) => {
          const date = new Date(article.date).toLocaleDateString("en-GB", {
            day: "numeric",
            month: "long",
            year: "numeric",
          });

          return (
            <article key={article.slug} className="py-10">
              <Link href={`/articles/${article.slug}`} className="group block">
                <div className="mb-3 flex items-center gap-3">
                  <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-600">
                    {article.topic}
                  </span>
                  <time className="text-sm text-gray-400">{date}</time>
                </div>
                <h2 className="mb-3 font-display text-2xl font-bold text-gray-900 transition-colors group-hover:text-blue-600 sm:text-3xl">
                  {article.title}
                </h2>
                <p className="mb-4 max-w-2xl text-base leading-relaxed text-gray-500">
                  {article.excerpt}
                </p>
                <span className="text-sm font-semibold text-blue-600 transition-colors group-hover:text-blue-700">
                  Read article →
                </span>
              </Link>
            </article>
          );
        })}
      </div>
    </div>
  );
}

import { getAllArticles } from "@/lib/mdx";
import { ArticleCard } from "@/components/ArticleCard";

type RelatedArticlesProps = {
  currentSlug: string;
  topic: string;
};

export function RelatedArticles({ currentSlug, topic }: RelatedArticlesProps) {
  const others = getAllArticles().filter((a) => a.slug !== currentSlug);
  if (others.length === 0) return null;

  const sameTopic = others.filter((a) => a.topic === topic);
  const related =
    sameTopic.length >= 2
      ? sameTopic.slice(0, 3)
      : [...sameTopic, ...others.filter((a) => a.topic !== topic)].slice(0, 3);

  return (
    <section className="mt-20 border-t border-gray-100 pt-12">
      <h2 className="mb-8 font-display text-3xl font-bold text-gray-900">Keep reading</h2>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {related.map((article) => (
          <ArticleCard
            key={article.slug}
            title={article.title}
            excerpt={article.excerpt}
            slug={article.slug}
            category={article.topic}
            readTime={article.readingTime}
            type={article.type}
          />
        ))}
      </div>
    </section>
  );
}

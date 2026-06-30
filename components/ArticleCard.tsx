import Link from "next/link";

export type ArticleCardProps = {
  title: string;
  excerpt: string;
  slug: string;
  category: string;
  readTime?: number;
};

export function ArticleCard({ title, excerpt, slug, category, readTime }: ArticleCardProps) {
  return (
    <Link
      href={`/articles/${slug}`}
      className="group flex flex-col rounded-lg border border-gray-200 bg-white p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-[0_4px_16px_rgba(37,99,235,0.08)]"
    >
      <span className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">
        {category}
      </span>
      <h3 className="mb-3 font-display text-xl font-semibold leading-snug text-gray-900 transition-colors group-hover:text-blue-700">
        {title}
      </h3>
      <p className="mb-6 flex-1 text-base leading-relaxed text-gray-500">{excerpt}</p>
      <div className="flex items-center justify-between">
        {readTime != null && (
          <span className="text-sm font-medium uppercase tracking-wide text-gray-400">
            {readTime} min read
          </span>
        )}
        <span className="text-sm font-semibold text-blue-600 opacity-0 transition-opacity group-hover:opacity-100">
          Read →
        </span>
      </div>
    </Link>
  );
}

import Link from "next/link";

// Card for compliance tool/vendor reviews (consent management platforms, DPA
// generators, etc.). Reviews are published through the regular article pipeline,
// so `slug` points at /articles/[slug].
export type ReviewCardProps = {
  title: string;
  slug: string;
  tool: string;
  rating: number;
  excerpt: string;
  date: string;
};

export function ReviewCard({ title, slug, tool, rating, excerpt, date }: ReviewCardProps) {
  const formattedDate = new Date(date).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <Link
      href={`/articles/${slug}`}
      className="group flex flex-col rounded border border-gray-200 bg-white p-5 transition-all hover:border-[#F5C518] hover:shadow-[0_2px_8px_rgba(0,0,0,0.06)]"
    >
      <div className="mb-4 flex items-center justify-between">
        <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-600">
          {tool}
        </span>
        <div className="flex items-center gap-0.5" aria-label={`Rating: ${rating} out of 5`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className={
                i < Math.floor(rating)
                  ? "text-yellow-400"
                  : i < rating
                    ? "text-yellow-300"
                    : "text-gray-200"
              }
            >
              ★
            </span>
          ))}
          <span className="ml-1.5 text-sm font-semibold text-gray-700">{rating}</span>
        </div>
      </div>

      <h3 className="mb-2 flex-1 text-base font-semibold leading-snug text-gray-900">
        {title}
      </h3>
      <p className="mb-5 text-sm leading-relaxed text-gray-500">{excerpt}</p>

      <div className="flex items-center justify-between">
        <time className="text-xs text-gray-400">{formattedDate}</time>
        <span className="text-xs font-semibold text-gray-400 opacity-0 transition-opacity group-hover:opacity-100">
          Read →
        </span>
      </div>
    </Link>
  );
}

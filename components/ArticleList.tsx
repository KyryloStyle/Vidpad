"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { type ArticleMeta } from "@/lib/mdx";
import { topicBadgeLabel } from "@/lib/topics";

const TOPICS = ["All", "GDPR & Data Privacy", "E-Commerce & Consumer Protection"];

type Props = { articles: ArticleMeta[]; initialTopic?: string };

export function ArticleList({ articles, initialTopic }: Props) {
  const [query, setQuery] = useState("");
  const [activeTopic, setActiveTopic] = useState(
    initialTopic && TOPICS.includes(initialTopic) ? initialTopic : "All",
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return articles.filter((a) => {
      const matchesTopic = activeTopic === "All" || a.topic === activeTopic;
      const matchesQuery =
        !q ||
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q);
      return matchesTopic && matchesQuery;
    });
  }, [articles, query, activeTopic]);

  const hasFilters = query !== "" || activeTopic !== "All";

  return (
    <div>
      {/* Search */}
      <div className="relative mb-4">
        <div className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search articles…"
          className="w-full rounded-xl border border-gray-200 bg-white py-3.5 pl-11 pr-10 text-base text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-gray-400 focus:ring-4 focus:ring-gray-100"
        />
        {query && (
          <button
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute inset-y-0 right-3 flex items-center px-1 text-gray-400 transition-colors hover:text-gray-700"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Topic filters */}
      <div className="mb-12 flex flex-wrap gap-2">
        {TOPICS.map((topic) => (
          <button
            key={topic}
            onClick={() => setActiveTopic(topic)}
            className={`rounded-full px-4 py-2 text-base font-medium transition-all sm:py-1.5 sm:text-sm ${
              activeTopic === topic
                ? "bg-gray-900 text-white"
                : "border border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
            }`}
          >
            {topic}
          </button>
        ))}
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="py-20 text-center">
          <p className="mb-1 text-base font-medium text-gray-900">No articles found</p>
          <p className="mb-6 text-sm text-gray-500">
            Try a different search term or topic.
          </p>
          {hasFilters && (
            <button
              onClick={() => { setQuery(""); setActiveTopic("All"); }}
              className="rounded-full border border-gray-200 px-5 py-2 text-sm font-medium text-gray-600 transition-colors hover:border-gray-300 hover:text-gray-900"
            >
              Clear filters
            </button>
          )}
        </div>
      ) : (
        <div className="divide-y divide-gray-100">
          {filtered.map((article) => {
            const date = new Date(article.date).toLocaleDateString("en-GB", {
              day: "numeric",
              month: "long",
              year: "numeric",
            });

            return (
              <article
                key={article.slug}
                className="-mx-4 rounded-lg px-4 py-10 transition-colors hover:bg-gray-50/50 sm:-mx-6 sm:px-6"
              >
                <Link href={`/articles/${article.slug}`} className="group block">
                  <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
                    <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-600">
                      {topicBadgeLabel(article.topic)}
                    </span>
                    {article.type === "case-study" && (
                      <span
                        className="rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gray-900"
                        style={{ background: "#F5C518" }}
                      >
                        Case study
                      </span>
                    )}
                    <time className="text-sm text-gray-400">{date}</time>
                    <span className="flex items-center gap-1 text-sm text-gray-400">
                      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                        <circle cx="12" cy="12" r="10" />
                        <polyline points="12 6 12 12 16 14" />
                      </svg>
                      {article.readingTime} min read
                    </span>
                  </div>
                  <h2 className="mb-3 font-display text-2xl font-bold text-gray-900 transition-colors group-hover:text-blue-600 sm:text-3xl">
                    {article.title}
                  </h2>
                  <p className="mb-4 max-w-2xl text-base leading-relaxed text-gray-500">
                    {article.excerpt}
                  </p>
                  <span className="text-base font-semibold text-blue-600 transition-colors group-hover:text-blue-700 sm:text-sm">
                    Read article →
                  </span>
                </Link>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

import Image from "next/image";
import Link from "next/link";
import { ArticleCard } from "@/components/ArticleCard";
import { DeadlineTracker } from "@/components/DeadlineTracker";
import { getAllArticles } from "@/lib/mdx";

const TOPICS = ["GDPR & Data Privacy", "E-Commerce & Consumer Protection"];

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <LatestSection />
      <DeadlineTracker />
      <BrowseByTopicSection />
      <AboutSection />
    </>
  );
}

function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      {/* EU map — absolutely positioned so it never affects text layout */}
      <div className="pointer-events-none absolute inset-y-0 right-0 hidden w-[65%] select-none lg:block">
        <Image
          src="/eu.svg"
          alt=""
          fill
          className="object-cover object-left opacity-[0.28] [filter:sepia(1)_hue-rotate(200deg)_saturate(3)_brightness(0.8)_contrast(1.2)]"
          aria-hidden
          priority
        />
      </div>

      {/* Text content — sits above the map in z-order */}
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <div className="py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <p className="animate-fade-up delay-1 mb-5 text-xs font-semibold uppercase tracking-widest text-blue-600">
              EU Regulation · Plain English
            </p>
            <h1 className="animate-fade-up delay-2 mb-6 font-display text-5xl font-bold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl lg:text-7xl">
              Know the rules.
              <br />
              Skip the fine.
            </h1>
            <p className="animate-fade-up delay-3 mb-10 text-xl leading-relaxed text-gray-500">
              GDPR and EU e-commerce law explained for online business owners who
              don&apos;t have an in-house legal team — plain English, every claim
              linked to the official source.
            </p>
            <div className="animate-fade-up delay-4 flex flex-wrap items-center gap-4">
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-100"
              >
                Read Latest <span aria-hidden>→</span>
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-base font-semibold text-gray-500 transition-colors hover:text-gray-900"
              >
                About vidpad <span aria-hidden>↗</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LatestSection() {
  const articles = getAllArticles().slice(0, 3);

  return (
    <section className="border-t border-gray-100 bg-gray-50/50 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-end justify-between">
          <h2 className="font-display text-4xl font-bold text-gray-900">Latest</h2>
          <Link
            href="/articles"
            className="text-base font-semibold text-blue-600 transition-colors hover:text-blue-700"
          >
            All articles →
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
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
      </div>
    </section>
  );
}

function BrowseByTopicSection() {
  const articles = getAllArticles();
  const countByTopic = (topic: string) => articles.filter((a) => a.topic === topic).length;

  return (
    <section className="border-t border-gray-100 bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 font-display text-4xl font-bold text-gray-900">Browse by Topic</h2>
        <div className="flex flex-wrap gap-3">
          {TOPICS.map((topic) => (
            <Link
              key={topic}
              href={`/articles?topic=${encodeURIComponent(topic)}`}
              className="rounded-full border border-gray-300 bg-white px-6 py-2.5 text-base font-medium text-gray-700 transition-all hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700"
            >
              {topic} <span className="text-gray-400">({countByTopic(topic)})</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="border-t border-gray-100 bg-gray-50/50 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-start lg:gap-20">
          <div>
            <h2 className="mb-6 font-display text-4xl font-bold text-gray-900">About vidpad</h2>
            <p className="mb-4 max-w-2xl text-lg leading-relaxed text-gray-600">
              If you sell online to EU or UK customers, the law applies to you whether you&apos;ve read it or not — GDPR for every byte of customer data you touch, and a growing stack of e-commerce and consumer-protection rules for every sale you make. Most founders find out what they missed from a complaint, an audit, or a fine.
            </p>
            <p className="max-w-2xl text-lg leading-relaxed text-gray-600">
              vidpad reads the regulations so you don&apos;t have to — and translates them into what to actually do. Written by a founder who runs an online business under these rules, not a lawyer: every claim about what the law requires links to the official source, so you can verify it yourself.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-xl border border-gray-200 bg-white p-6 lg:flex-col lg:items-center lg:text-center">
            <div className="relative h-14 w-14 flex-shrink-0 overflow-hidden rounded-full border-2 border-gray-100 shadow-sm">
              <Image src="/kyryloface.jpg" alt="Kyrylo Yurchenko" fill className="object-cover" />
            </div>
            <div>
              <p className="font-semibold text-gray-900">Kyrylo Yurchenko</p>
              <p className="mb-3 text-sm text-gray-500">CEO & Founder, vidpad.dev</p>
              <div className="flex items-center gap-3 text-gray-400 lg:justify-center">
                <a href="https://github.com/kyryloyurchenko" target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="transition-colors hover:text-gray-900">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.09.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z"/></svg>
                </a>
                <a href="https://x.com/kyryloyurchenko" target="_blank" rel="noopener noreferrer" aria-label="X" className="transition-colors hover:text-gray-900">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.857L1.645 2.25h6.844l4.259 5.631 5.496-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z"/></svg>
                </a>
                <a href="https://linkedin.com/in/kyryloyurchenko" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="transition-colors hover:text-gray-900">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


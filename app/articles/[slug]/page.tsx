import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { getAllSlugs, getArticleBySlug } from "@/lib/mdx";
import { topicBadgeLabel } from "@/lib/topics";
import { extractToc } from "@/lib/toc";
import { AffiliateDisclosure } from "@/components/AffiliateDisclosure";
import { LegalDisclaimer } from "@/components/LegalDisclaimer";
import { EmailCapture } from "@/components/EmailCapture";
import { RelatedArticles } from "@/components/RelatedArticles";
import { TableOfContents } from "@/components/TableOfContents";
import { ReadingProgress } from "@/components/ReadingProgress";
import {
  MdxH2, MdxH3,
  MdxTable, MdxThead, MdxTh, MdxTd, MdxTr,
  PullQuote, StatRow, Stat, Terminal, Insight, VerdictCard,
} from "@/components/mdx";

type Props = { params: { slug: string } };

const mdxComponents = {
  h2: MdxH2,
  h3: MdxH3,
  table: MdxTable,
  thead: MdxThead,
  th: MdxTh,
  td: MdxTd,
  tr: MdxTr,
  PullQuote,
  StatRow,
  Stat,
  Terminal,
  Insight,
  VerdictCard,
};

export async function generateStaticParams() {
  return getAllSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};

  return {
    title: article.title,
    description: article.excerpt,
    authors: [{ name: "Kyrylo Yurchenko", url: "https://vidpad.dev/about" }],
    alternates: { canonical: `https://vidpad.dev/articles/${article.slug}` },
    openGraph: {
      type: "article",
      title: article.title,
      description: article.excerpt,
      url: `https://vidpad.dev/articles/${article.slug}`,
      siteName: "vidpad.dev",
      publishedTime: article.date,
      modifiedTime: article.updated,
      authors: ["https://vidpad.dev/about"],
      tags: [article.topic],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.excerpt,
      creator: "@kyryloyurchenko",
    },
  };
}

export default function ArticlePage({ params }: Props) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const toc = extractToc(article.content);

  const date = new Date(article.date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.excerpt,
    datePublished: article.date,
    dateModified: article.updated,
    author: {
      "@type": "Person",
      name: "Kyrylo Yurchenko",
      url: "https://vidpad.dev/about",
    },
    publisher: {
      "@type": "Organization",
      name: "vidpad.dev",
      url: "https://vidpad.dev",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://vidpad.dev/articles/${article.slug}`,
    },
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ReadingProgress />
      {/* Article header — full width above the grid */}
      <div className="mb-12 max-w-3xl">
        <div className="mb-5 flex flex-wrap items-center gap-2">
          <span className="inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-600">
            {topicBadgeLabel(article.topic)}
          </span>
          {article.type === "case-study" && (
            <span
              className="inline-block rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-widest text-gray-900"
              style={{ background: "#F5C518" }}
            >
              Case study
            </span>
          )}
        </div>
        <h1 className="mb-7 font-display text-4xl font-bold leading-[1.1] tracking-tight text-gray-900 sm:text-5xl">
          {article.title}
        </h1>
        <p className="mb-7 text-xl leading-relaxed text-gray-500">{article.excerpt}</p>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-b border-gray-100 py-4 text-sm">
          <span className="font-medium text-gray-700">Kyrylo Yurchenko</span>
          <span className="text-gray-300" aria-hidden>·</span>
          <time dateTime={article.date} className="text-gray-400">{date}</time>
          <span className="text-gray-300" aria-hidden>·</span>
          <span className="flex items-center gap-1.5 text-gray-400">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
            {article.readingTime} min read
          </span>
        </div>
      </div>

      {/* Two-column grid: article body + TOC sidebar */}
      <div className="flex gap-16">
        {/* Body */}
        <div className="min-w-0 flex-1">
          <LegalDisclaimer variant="article" />
          <div
            className={[
              "prose prose-lg prose-gray max-w-none",
              "prose-headings:font-display prose-headings:font-bold prose-headings:tracking-tight prose-headings:text-gray-900",
              "prose-h2:text-[1.75rem] prose-h2:leading-tight prose-h2:mt-20 prose-h2:mb-6 prose-h2:pb-4 prose-h2:border-b prose-h2:border-gray-100",
              "prose-h3:text-xl prose-h3:leading-snug prose-h3:font-semibold prose-h3:mt-12 prose-h3:mb-4 prose-h3:text-blue-900",
              "prose-p:text-gray-600",
              "prose-li:text-gray-600 prose-li:leading-[1.8] prose-ul:my-6 prose-ol:my-6 prose-li:my-2",
              "prose-a:text-blue-600 prose-a:font-medium prose-a:no-underline hover:prose-a:underline",
              "prose-strong:text-gray-900 prose-strong:font-semibold",
              "prose-code:rounded prose-code:bg-gray-100 prose-code:px-1.5 prose-code:py-0.5 prose-code:text-[0.875em] prose-code:font-mono prose-code:text-gray-800 prose-code:before:content-none prose-code:after:content-none",
              "prose-pre:rounded-xl prose-pre:bg-gray-900 prose-pre:text-gray-100 prose-pre:overflow-x-auto",
              "prose-pre:code:bg-transparent prose-pre:code:p-0 prose-pre:code:text-inherit",
              "prose-blockquote:border-l-[3px] prose-blockquote:border-blue-500 prose-blockquote:text-gray-500 prose-blockquote:not-italic prose-blockquote:font-normal",
            ].join(" ")}
          >
            <MDXRemote
              source={article.content}
              options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
              components={mdxComponents}
            />
          </div>

          <div className="mt-16">
            <EmailCapture />
          </div>

          <div className="mt-10 border-t border-gray-100 pt-8">
            <AffiliateDisclosure />
          </div>
        </div>

        {/* Sticky TOC sidebar */}
        <TableOfContents items={toc} />
      </div>

      <RelatedArticles currentSlug={article.slug} topic={article.topic} />
    </div>
  );
}

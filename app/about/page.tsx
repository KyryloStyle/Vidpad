import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllArticles, type ArticleMeta } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "About",
  description:
    "vidpad.dev is developer media for European developers — honest, long-form writing on AI tools, developer careers, and privacy & security.",
};

export default function AboutPage() {
  const latest = getAllArticles()[0];
  return (
    <>
      <MissionSection latest={latest} />
      <WhyEuropeSection />
      <FounderSection />
    </>
  );
}

function MissionSection({ latest }: { latest: ArticleMeta }) {
  return (
    <section className="relative overflow-hidden border-b border-gray-100 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid items-center gap-16 py-24 sm:py-32 lg:grid-cols-2 lg:gap-20">
          {/* Left — explanation */}
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-widest text-blue-600">
              About vidpad
            </p>
            <h1 className="mb-7 font-display text-5xl font-bold leading-[1.05] tracking-tight text-gray-900 sm:text-6xl">
              Dev media for the{" "}
              <span className="relative inline-block">
                <span className="relative z-10">European</span>
                <span
                  aria-hidden
                  className="absolute inset-x-0 bottom-1 -z-0 h-3 rounded-sm opacity-40"
                  style={{ background: "#F5C518" }}
                />
              </span>{" "}
              developer.
            </h1>
            <p className="mb-5 text-xl leading-relaxed text-gray-600">
              The questions European developers are actually asking aren&apos;t being answered by San Francisco tech blogs. Which AI tools change how you work — and which are a distraction? How do you build a career when the industry is being restructured in real time? What does the EU AI Act mean for the product you&apos;re shipping next quarter?
            </p>
            <p className="mb-5 text-lg leading-relaxed text-gray-500">
              vidpad covers AI tools, developer careers, and privacy & security — three topics that are deeply intertwined for anyone building software in Europe right now.
            </p>
            <p className="text-lg leading-relaxed text-gray-500">
              No press releases, no benchmarks paid for by the vendor. Long-form writing, published when there&apos;s something worth saying.
            </p>
          </div>

          {/* Right — latest article preview */}
          <div className="flex items-center justify-center lg:justify-end">
            <Link
              href={`/articles/${latest.slug}`}
              className="group w-full max-w-sm rounded-2xl border border-gray-200 bg-white p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <span className="mb-4 inline-block rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-blue-600">
                {latest.topic}
              </span>
              <h3 className="mb-3 font-display text-xl font-bold leading-snug text-gray-900 transition-colors group-hover:text-blue-600">
                {latest.title}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-gray-500">
                {latest.excerpt}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative h-8 w-8 flex-shrink-0 overflow-hidden rounded-full border border-gray-100">
                    <Image src="/kyryloface.jpg" alt="Kyrylo Yurchenko" fill className="object-cover" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-gray-900">Kyrylo Yurchenko</p>
                    <p className="text-xs text-gray-400">{latest.readingTime} min read</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-blue-600 transition-colors group-hover:text-blue-700">
                  Read →
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyEuropeSection() {
  const pillars = [
    {
      label: "AI tools",
      body: "Not benchmarks and demos — real usage. vidpad covers AI coding tools through the lens of production: where they genuinely save time, where they introduce subtle bugs, and what it actually costs when they get something wrong in your codebase.",
      accent: true,
    },
    {
      label: "Career",
      body: "AI is compressing some roles and creating others. vidpad writes about developer careers without the hype: how to position yourself in a market that's changing faster than job boards can track, and how European hiring differs from what US tech media projects.",
      accent: false,
    },
    {
      label: "Privacy & Security",
      body: "European developers don't get to treat GDPR, the EU AI Act, or data residency as afterthoughts. vidpad covers what these regulations mean as engineering constraints — the architecture decisions they force, the tools that handle them well, and the tradeoffs nobody talks about.",
      accent: false,
    },
  ];

  return (
    <section className="border-b border-gray-100 bg-gray-50/50 px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-12 font-display text-4xl font-bold text-gray-900">What vidpad covers</h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {pillars.map((p) => (
            <div
              key={p.label}
              className={`flex min-h-[200px] flex-col rounded-xl border bg-white p-8 ${
                p.accent ? "border-[#F5C518]/60 shadow-[0_0_0_1px_#F5C51820]" : "border-gray-200"
              }`}
            >
              {p.accent && (
                <span
                  className="mb-4 inline-block h-1 w-8 rounded-full"
                  style={{ background: "#F5C518" }}
                />
              )}
              <p className="mb-3 font-semibold text-gray-900">{p.label}</p>
              <p className="text-base leading-relaxed text-gray-500">{p.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FounderSection() {
  return (
    <section className="bg-white px-4 py-24 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col gap-6 rounded-2xl border border-gray-200 bg-gray-50/50 p-8 sm:flex-row sm:items-center sm:gap-10">
          {/* Founder photo */}
          <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full border-2 border-gray-200 shadow-sm">
            <Image
              src="/kyryloface.jpg"
              alt="Kyrylo Yurchenko, Founder of vidpad.dev"
              fill
              className="object-cover"
            />
          </div>

          {/* Bio */}
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-900">Kyrylo Yurchenko</p>
            <p className="mb-3 text-sm text-gray-500">CEO & Founder, vidpad.dev</p>
            <p className="mb-3 text-sm leading-relaxed text-gray-500">
              Kyrylo is a Ukrainian software engineer living and working in Germany. He&apos;s been building with AI coding tools since before most companies had a policy about them, and has watched the developer landscape shift faster than any job board or publication has been able to keep up with.
            </p>
            <p className="text-sm leading-relaxed text-gray-500">
              We started vidpad because the media we wanted to read didn&apos;t exist: honest takes on AI tools from people who use them daily, career writing that accounts for how European companies actually hire, and security coverage that treats regulation as an engineering constraint — not a legal footnote. Everything we publish is based on things we&apos;ve built, tested, or broken.
            </p>
          </div>

          {/* Social links */}
          <div className="flex items-center gap-4 text-gray-400 sm:flex-col sm:gap-3">
            <a
              href="https://github.com/kyryloyurchenko"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="transition-colors hover:text-gray-900"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.09.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.604-3.369-1.342-3.369-1.342-.454-1.155-1.11-1.462-1.11-1.462-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.202 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.577.688.48C19.138 20.163 22 16.418 22 12c0-5.523-4.477-10-10-10z" />
              </svg>
            </a>
            <a
              href="https://x.com/kyryloyurchenko"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="transition-colors hover:text-gray-900"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.736-8.857L1.645 2.25h6.844l4.259 5.631 5.496-5.631zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/kyryloyurchenko"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="transition-colors hover:text-gray-900"
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/articles"
            className="inline-flex items-center gap-2 rounded-full bg-blue-600 px-8 py-3.5 text-base font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-100"
          >
            Read the articles <span aria-hidden>→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

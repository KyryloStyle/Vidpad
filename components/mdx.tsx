import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { slugifyHeading } from "@/lib/toc";

/* ── Headings with anchor IDs ───────────────────────────────────────────── */

function extractText(node: ReactNode): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(extractText).join("");
  if (node && typeof node === "object" && "props" in node)
    return extractText((node as { props: { children?: ReactNode } }).props.children);
  return "";
}

export function MdxH2({ children }: { children?: ReactNode }) {
  const id = slugifyHeading(extractText(children));
  return (
    <h2 id={id} className="group relative scroll-mt-24">
      <span aria-hidden className="mb-4 block h-[3px] w-10 rounded-full" style={{ background: "#F5C518" }} />
      <a href={`#${id}`} className="absolute -left-5 top-8 hidden text-gray-300 no-underline transition-opacity group-hover:opacity-100 lg:block" aria-hidden>#</a>
      {children}
    </h2>
  );
}

export function MdxH3({ children }: { children?: ReactNode }) {
  const id = slugifyHeading(extractText(children));
  return (
    <h3 id={id} className="scroll-mt-24 flex items-center gap-2.5">
      <span aria-hidden className="mt-0.5 inline-block h-2 w-2 shrink-0 rounded-full bg-blue-500" />
      {children}
    </h3>
  );
}

/* ── Pull quote ─────────────────────────────────────────────────────────── */

export function PullQuote({ children }: { children?: ReactNode }) {
  return (
    <div className="not-prose my-12 border-l-4 py-2 pl-7" style={{ borderColor: "#F5C518" }}>
      <p className="font-display text-2xl font-bold leading-snug tracking-tight text-gray-900 sm:text-3xl">
        {children}
      </p>
    </div>
  );
}

/* ── Stat row ───────────────────────────────────────────────────────────── */

export function StatRow({ children }: { children?: ReactNode }) {
  return (
    <div className="not-prose my-10 grid grid-cols-2 gap-4 sm:grid-cols-3">
      {children}
    </div>
  );
}

export function Stat({ value, label, sub }: { value: string; label: string; sub?: string }) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-gray-100 bg-gray-50 px-4 py-6 text-center">
      <span className="font-display text-4xl font-bold tracking-tight text-gray-900">{value}</span>
      <span className="mt-2 text-xs font-semibold uppercase tracking-widest text-gray-500">{label}</span>
      {sub && <span className="mt-1 text-xs text-gray-400">{sub}</span>}
    </div>
  );
}

/* ── Terminal window ────────────────────────────────────────────────────── */

export function Terminal({ children, title = "bash" }: { children?: ReactNode; title?: string }) {
  const raw = typeof children === "string" ? children : extractText(children);
  const lines = raw.trim().split("\n");
  return (
    <div className="not-prose my-10 overflow-hidden rounded-xl border border-gray-800 bg-gray-950 text-sm shadow-lg">
      <div className="flex items-center gap-1.5 border-b border-gray-800 bg-gray-900 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-red-500 opacity-80" />
        <span className="h-3 w-3 rounded-full bg-yellow-400 opacity-80" />
        <span className="h-3 w-3 rounded-full bg-green-500 opacity-80" />
        <span className="ml-3 font-mono text-xs text-gray-500">{title}</span>
      </div>
      <div className="overflow-x-auto p-5">
        {lines.map((line, i) => (
          <div key={i} className="flex gap-3 font-mono leading-relaxed">
            <span className="select-none text-gray-600">$</span>
            <span className="text-gray-100">{line}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── Insight callout ────────────────────────────────────────────────────── */

export function Insight({ children }: { children?: ReactNode }) {
  return (
    <div className="not-prose my-10 flex gap-4 rounded-xl border border-blue-100 bg-blue-50 p-6">
      <div className="mt-0.5 shrink-0 text-blue-500">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      </div>
      <div className="prose prose-sm max-w-none text-blue-900 prose-strong:text-blue-900 prose-p:text-blue-800 prose-p:leading-relaxed prose-p:my-1">
        {children}
      </div>
    </div>
  );
}

/* ── Table ─────────────────────────────────────────────────────────────── */

export function MdxTable({ children }: { children?: ReactNode }) {
  return (
    <div className="-mx-4 my-10 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <table className="min-w-full overflow-hidden rounded-xl border border-gray-200 text-sm">
        {children}
      </table>
    </div>
  );
}

export function MdxThead({ children }: { children?: ReactNode }) {
  return <thead className="bg-gray-50">{children}</thead>;
}

export function MdxTh({ children }: { children?: ReactNode }) {
  return (
    <th className="border-b-2 border-gray-200 px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-500 whitespace-nowrap">
      {children}
    </th>
  );
}

export function MdxTd({ children }: { children?: ReactNode }) {
  return (
    <td className="border-b border-gray-100 px-4 py-3.5 align-top text-gray-600 last:border-b-0">
      {children}
    </td>
  );
}

export function MdxTr({ children, ...props }: ComponentPropsWithoutRef<"tr">) {
  return (
    <tr className="transition-colors even:bg-gray-50/60 hover:bg-blue-50/30" {...props}>
      {children}
    </tr>
  );
}

/* ── Verdict card ───────────────────────────────────────────────────────── */

const BADGE: Record<string, string> = {
  OpenCode: "bg-gray-900 text-white",
  "Claude Code": "bg-blue-600 text-white",
  "Copilot CLI": "bg-gray-700 text-white",
};

export function VerdictCard({ tool, children }: { tool: string; children?: ReactNode }) {
  return (
    <div className="not-prose my-8 rounded-xl border border-gray-200 bg-white p-7 shadow-sm">
      <span className={`mb-5 inline-block rounded-full px-3 py-1 text-xs font-bold uppercase tracking-widest ${BADGE[tool] ?? "bg-gray-200 text-gray-800"}`}>
        {tool}
      </span>
      <div className="prose prose-sm prose-gray max-w-none prose-p:text-gray-600 prose-p:leading-[1.75] prose-strong:text-gray-900 prose-strong:font-semibold prose-h3:text-base prose-h3:font-bold prose-h3:text-gray-900 prose-h3:mb-3 prose-h3:mt-0">
        {children}
      </div>
    </div>
  );
}

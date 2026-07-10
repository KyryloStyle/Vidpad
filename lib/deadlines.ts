export type RegulationDeadline = {
  date: string; // ISO date, e.g. "2026-07-31"
  title: string;
  description: string;
  sourceUrl: string;
  pillar: string;
};

// Dates verified against the official EUR-Lex texts linked in sourceUrl.
export const REGULATION_DEADLINES: RegulationDeadline[] = [
  {
    date: "2026-07-31",
    title: "Right to Repair Directive applies",
    description:
      "Directive (EU) 2024/1799 applies across member states. Sellers and manufacturers of covered goods (phones, tablets, household appliances) must offer repair within a reasonable time and price, and repairs extend the legal guarantee by 12 months.",
    sourceUrl: "https://eur-lex.europa.eu/eli/dir/2024/1799/oj",
    pillar: "E-Commerce & Consumer Protection",
  },
  {
    date: "2026-09-27",
    title: "Green claims rules under Directive (EU) 2024/825 apply",
    description:
      "National measures implementing the Empowering Consumers for the Green Transition Directive apply. Generic claims like “sustainable” or offset-based “carbon neutral” are banned, and sustainability labels must be backed by a public authority or approved certification scheme.",
    sourceUrl: "https://eur-lex.europa.eu/eli/dir/2024/825/oj",
    pillar: "E-Commerce & Consumer Protection",
  },
  {
    date: "2026-12-09",
    title: "New Product Liability Directive takes effect",
    description:
      "Directive (EU) 2024/2853 must be transposed by member states, and applies to products placed on the EU market after this date — with software and AI systems now explicitly counting as products for liability purposes.",
    sourceUrl: "https://eur-lex.europa.eu/eli/dir/2024/2853/oj",
    pillar: "E-Commerce & Consumer Protection",
  },
  {
    date: "2027-01-12",
    title: "EU Data Act: cloud switching charges banned",
    description:
      "Under Regulation (EU) 2023/2854, cloud and SaaS providers may no longer charge customers switching fees or data-egress charges when moving to another provider — the end of the Data Act's transition period on paid switching.",
    sourceUrl: "https://eur-lex.europa.eu/eli/reg/2023/2854/oj",
    pillar: "GDPR & Data Privacy",
  },
];

export function getUpcomingDeadlines(): RegulationDeadline[] {
  const today = new Date().toISOString().slice(0, 10);
  return REGULATION_DEADLINES.filter((d) => d.date >= today).sort((a, b) =>
    a.date < b.date ? -1 : 1,
  );
}

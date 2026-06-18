export type TocItem = { level: 2 | 3; text: string; id: string };

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function extractToc(markdown: string): TocItem[] {
  const items: TocItem[] = [];
  const lines = markdown.split("\n");
  for (const line of lines) {
    const m2 = line.match(/^##\s+(.+)$/);
    const m3 = line.match(/^###\s+(.+)$/);
    if (m2) items.push({ level: 2, text: m2[1].trim(), id: slugifyHeading(m2[1].trim()) });
    else if (m3) items.push({ level: 3, text: m3[1].trim(), id: slugifyHeading(m3[1].trim()) });
  }
  return items;
}

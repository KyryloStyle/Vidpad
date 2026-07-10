import fs from "fs";
import path from "path";
import matter from "gray-matter";

const ARTICLES_DIR = path.join(process.cwd(), "content/articles");

export type ArticleType = "article" | "case-study";

export type ArticleMeta = {
  title: string;
  slug: string;
  date: string;
  updated: string;
  author: string;
  topic: string;
  excerpt: string;
  type: ArticleType;
  readingTime: number;
};

function calculateReadingTime(content: string): number {
  const words = content
    .replace(/```[\s\S]*?```/g, (m) => m.replace(/\S+/g, "w"))
    .replace(/[#*`_~[\]()>|]/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export type Article = ArticleMeta & {
  content: string;
};

function parseMeta(data: Record<string, unknown>, content: string): ArticleMeta {
  const frontmatter = data as Omit<ArticleMeta, "readingTime" | "type"> & { type?: ArticleType };
  return {
    ...frontmatter,
    type: frontmatter.type ?? "article",
    readingTime: calculateReadingTime(content),
  };
}

export function getAllArticles(): ArticleMeta[] {
  const files = fs.readdirSync(ARTICLES_DIR).filter((f) => f.endsWith(".mdx"));

  return files
    .map((file) => {
      const raw = fs.readFileSync(path.join(ARTICLES_DIR, file), "utf-8");
      const { data, content } = matter(raw);
      return parseMeta(data, content);
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getArticleBySlug(slug: string): Article | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const raw = fs.readFileSync(filePath, "utf-8");
  const { data, content } = matter(raw);

  return { ...parseMeta(data, content), content };
}

export function getAllSlugs(): string[] {
  return fs
    .readdirSync(ARTICLES_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""));
}

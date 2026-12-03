
import fs from "fs";
import path from "path";
import matter from "gray-matter";

export const CATEGORIES = [
  "Computer Science & Mathematics",
  "Artificial Intelligence",
  "Human Mind & Cognition",
  "Philosophy",
  "Technology & Society",
  "Personal Notes",
] as const;

export type Meta = {
  slug: string;
  title: string;
  description: string;
  date: string;
  category: string;
  kind: "essay" | "research";
  minutes: number;
  image?: string;
  imageAlt?: string;
};

export type Post = Meta & { content: string };

const dir = path.join(process.cwd(), "content/essays");

export function getAllPosts(): Post[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => {
      const { data, content } = matter(
        fs.readFileSync(path.join(dir, f), "utf8")
      );

      const words = content.split(/\s+/).filter(Boolean).length;

      // Fallback: first markdown image inside the article
      const inline = content.match(/!\[([^\]]*)\]\(([^)\s]+)/);

      // Safely validate date
      const parsedDate = data.date ? new Date(data.date) : null;

      const date =
        parsedDate && !isNaN(parsedDate.getTime())
          ? parsedDate.toISOString().slice(0, 10)
          : "Coming Soon";

      return {
        slug: f.replace(/\.mdx$/, ""),
        title: data.title ?? "Coming Soon",
        description:
          data.description ?? "This article is currently being prepared.",
        date,
        category: data.category ?? "Personal Notes",
        kind: data.kind === "research" ? "research" : "essay",
        minutes: Math.max(1, Math.round(words / 220)),
        content,
        image: data.image ?? inline?.[2],
        imageAlt: data.imageAlt ?? inline?.[1] ?? "",
      } as Post;
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

export const getMetas = (): Meta[] =>
  getAllPosts().map(({ content, ...m }) => m);

export const getPost = (slug: string) =>
  getAllPosts().find((p) => p.slug === slug);

export const fmtDate = (d: string) => {
  if (!d || d === "Coming Soon") return "Coming Soon";

  const parsed = new Date(d + "T00:00:00Z");

  if (isNaN(parsed.getTime())) return "Coming Soon";

  return parsed.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
};

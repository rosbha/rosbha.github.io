import type { Metadata } from "next";
import PostList from "@/components/PostList";
import { getMetas, CATEGORIES } from "@/lib/posts";
export const metadata: Metadata = { title: "Research" };
export default function Page() {
  return (
    <>
      <h1 className="mt-6 text-4xl">Research</h1>
      <p className="mt-3 text-muted">Longer, more technical notes. Set <code>kind: research</code> in an article’s frontmatter to list it here.</p>
      <div className="mt-8"><PostList posts={getMetas().filter((p) => p.kind === "research")} categories={CATEGORIES} /></div>
    </>
  );
}

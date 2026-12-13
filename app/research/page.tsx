import type { Metadata } from "next";
import PostList from "@/components/PostList";
import { getMetas, CATEGORIES } from "@/lib/posts";
export const metadata: Metadata = { title: "Research" };
export default function Page() {
  return (
    <>
      <div className="mt-2"><PostList posts={getMetas().filter((p) => p.kind === "research")} categories={CATEGORIES} /></div>
    </>
  );
}

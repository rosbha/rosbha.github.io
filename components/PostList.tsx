"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Search, X } from "lucide-react";
import type { Meta } from "@/lib/posts";

const fmt = (d: string) =>
  new Date(d + "T00:00:00Z").toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });

export default function PostList({
  posts,
  categories,
  initialCategory = "",
}: {
  posts: Meta[];
  categories: readonly string[];
  initialCategory?: string;
}) {
  const [cat, setCat] = useState(initialCategory);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("category");
    if (c && categories.includes(c)) setCat(c);
  }, [categories]);
  const q = query.trim().toLowerCase();
  const shown = posts.filter((p) => {
    if (cat && p.category !== cat) return false;
    if (!q) return true;
    return (
      p.title.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    );
  });

  return (
    <div>
      <div className="relative mb-5">
        <Search size={15} strokeWidth={1.5} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search writings…"
          aria-label="Search writings"
          className="w-full border border-rule bg-transparent py-2 pl-9 pr-8 font-sans text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none"
        />
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted transition-colors hover:text-ink"
          >
            <X size={15} strokeWidth={1.5} />
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-x-4 gap-y-2 font-sans text-xs">
        <button
          type="button"
          onClick={() => setCat("")}
          className={`transition-colors ${cat === "" ? "font-medium text-accent" : "text-muted hover:text-ink"}`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`transition-colors ${cat === c ? "font-medium text-accent" : "text-muted hover:text-ink"}`}
          >
            {c}
          </button>
        ))}
      </div>

      {shown.length > 0 ? (
        <ul className="mt-4 border-t border-rule pt-1">
          {shown.map((p) => (
            <Entry key={p.slug} p={p} />
          ))}
        </ul>
      ) : (
        <p className="mt-8 border-t border-rule pt-6 font-sans text-sm text-muted">
          No matching writings found.
        </p>
      )}
    </div>
  );
}

export function Entry({ p }: { p: Meta }) {
  return (
    <li className="border-t border-rule py-4 first:border-t-0">
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          <h3 className="text-[1.25rem] leading-tight tracking-[-0.01em]">
            <Link href={`/essays/${p.slug}`} className="transition-colors hover:text-accent">{p.title}</Link>
          </h3>
          <p className="mt-1 text-[0.95rem] leading-snug tracking-[-0.005em] text-muted">{p.description}</p>
          <p className="mt-1.5 font-sans text-xs text-muted">{fmt(p.date)} · {p.minutes} min read · {p.category}</p>
        </div>
        {p.image && (
          <Link href={`/essays/${p.slug}`} tabIndex={-1} aria-hidden className="shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={p.image}
              alt={p.imageAlt ?? ""}
              loading="lazy"
              className="h-20 w-20 border border-rule object-cover transition-opacity hover:opacity-85 sm:h-24 sm:w-24"
            />
          </Link>
        )}
      </div>
    </li>
  );
}

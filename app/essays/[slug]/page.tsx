import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import rehypeHighlight from "rehype-highlight";
import GithubSlugger from "github-slugger";
import Progress from "@/components/Progress";
import CopyLink from "@/components/CopyLink";
import { getAllPosts, getPost, fmtDate } from "@/lib/posts";
import { site } from "@/lib/site";
import { ArrowBigRight,ArrowBigLeft } from "lucide-react";

export const generateStaticParams = () => getAllPosts().map((p) => ({ slug: p.slug }));

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const p = getPost(params.slug);
  if (!p) return {};
  const image = p.image ?? "/favicon.png";
  const imageAlt = p.imageAlt || p.title;
  return {
    title: p.title, description: p.description,
    authors: [{ name: site.name }],
    alternates: { canonical: `/essays/${p.slug}` },
    openGraph: {
      type: "article", title: p.title, description: p.description,
      publishedTime: p.date, authors: [site.name], url: `/essays/${p.slug}`,
      images: [{ url: image, alt: imageAlt }],
    },
    twitter: {
      card: p.image ? "summary_large_image" : "summary",
      title: p.title, description: p.description,
      images: [image],
    },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const all = getAllPosts();
  const i = all.findIndex((p) => p.slug === params.slug);
  if (i < 0) notFound();
  const p = all[i], newer = all[i - 1], older = all[i + 1];

  const slugger = new GithubSlugger();
  const toc = [...p.content.matchAll(/^(##|###)\s+(.+)$/gm)].map((m) => {
    const text = m[2].replace(/[`*_]/g, "");
    return { level: m[1].length, text, id: slugger.slug(text) };
  });

  return (
    <article className="pt-6">
      <Progress />
      <header>
        <p className="font-sans text-xs text-muted"><Link className="hover:text-ink" href={`/essays?category=${encodeURIComponent(p.category)}`}>{p.category}</Link></p>
        <h3 className="mt-3 text-[1.4rem] font-semibold leading-[1.15] sm:text-[3rem]">{p.title}</h3>
        <p className="mt-2 text-xl italic text-muted">{p.description}</p>
        <p className="mt-3 flex flex-wrap gap-x-4 font-sans text-xs text-muted">
          <span>By Roshan Bhatta</span>
          <time dateTime={p.date}>{fmtDate(p.date)}</time>
          <span>{p.minutes} min read</span>
          <CopyLink />
        </p>
      </header>
      <hr className="my-8 border-rule" />
      {toc.length >= 3 && (
        <nav aria-label="Table of contents" className="mb-10 font-sans text-sm">
          <details>
            <summary className="cursor-pointer text-muted transition-colors hover:text-ink">Contents</summary>
            <ol className="mt-3 space-y-1.5">
              {toc.map((t) => (
                <li key={t.id} className={t.level === 3 ? "pl-4" : ""}><a className="text-muted transition-colors hover:text-accent" href={`#${t.id}`}>{t.text}</a></li>
              ))}
            </ol>
          </details>
        </nav>
      )}
      <div className="prose-essay">
        <MDXRemote source={p.content} options={{ mdxOptions: { remarkPlugins: [remarkGfm, remarkMath], rehypePlugins: [rehypeSlug, rehypeKatex, [rehypeHighlight, { detect: false }]] } }} />
      </div>
      <nav aria-label="More essays" className="mt-20 grid gap-6 border-t border-rule pt-6 font-sans text-sm sm:grid-cols-2">
        <div>{newer && <Link href={`/essays/${newer.slug}`} className="group block"><span className="text-xs text-muted"><ArrowBigRight size={14} /></span><span className="mt-1 block font-serif text-lg transition-colors group-hover:text-accent">{newer.title}</span></Link>}</div>
        <div className="sm:text-right">{older && <Link href={`/essays/${older.slug}`} className="group block"><span className="text-xs text-muted"><ArrowBigLeft size={14} /></span><span className="mt-1 block font-serif text-lg transition-colors group-hover:text-accent">{older.title}</span></Link>}</div>
      </nav>
    </article>
  );
}

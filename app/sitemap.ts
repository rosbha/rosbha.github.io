import type { MetadataRoute } from "next";
import { getMetas } from "@/lib/posts";
import { site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/essays", "/research", "/about"].map((p) => ({ url: site.url + p }));
  return [...pages, ...getMetas().map((p) => ({ url: `${site.url}/essays/${p.slug}`, lastModified: p.date }))];
}

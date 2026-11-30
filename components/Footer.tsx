import { Github, Linkedin, Rss } from "lucide-react";
import { site } from "@/lib/site";

const a = "inline-flex items-center gap-1.5 transition-colors hover:text-ink";

export default function Footer() {
  return (
    <footer className="mx-auto max-w-[720px] border-t border-rule px-5 py-8 font-sans text-xs text-muted">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p>© {new Date().getFullYear()} {site.name}</p>
        <p className="flex items-center gap-5">
          <a className={a} href="/feed.xml">
            <Rss size={14} strokeWidth={1.5} aria-hidden /> RSS
          </a>
          <a className={a} href={site.github}>
            <Github size={14} strokeWidth={1.5} aria-hidden /> GitHub
          </a>
          <a className={a} href={site.linkedin}>
            <Linkedin size={14} strokeWidth={1.5} aria-hidden /> LinkedIn
          </a>
        </p>
      </div>
      <p className="mt-3 italic">Built with curiosity.</p>
    </footer>
  );
}
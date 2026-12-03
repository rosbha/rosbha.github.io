import { Github, Linkedin, Rss } from "lucide-react";
import { site } from "@/lib/site";
import { Mail, Link } from "lucide-react";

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
            <Github size={14} strokeWidth={1.5} aria-hidden /> 
          </a>
          <a className={a} href={site.linkedin}>
            <Linkedin size={14} strokeWidth={1.5} aria-hidden /> 
          </a>
          <a className={a} href={site.email}>
            <Mail size={14} strokeWidth={1.5} aria-hidden /> 
          </a>
          <a className={a} href={site.website}>
            <Link size={14} strokeWidth={1.5} aria-hidden /> 
          </a>
        </p>
      </div>
    </footer>
  );
}
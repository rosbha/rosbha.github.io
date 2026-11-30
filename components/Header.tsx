"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "/essays", label: "Essays" },
  { href: "/research", label: "Research" },
  { href: "/about", label: "About" },
];
const linkClass = "text-muted transition-colors hover:text-ink";

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu after navigating
  useEffect(() => setOpen(false), [pathname]);

  // Close with Escape
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <header className="mx-auto max-w-[720px] px-5 py-8 font-sans text-sm">
      <div className="flex items-center justify-between">
        <Link href="/" className="font-medium text-ink">Roshan Bhatta</Link>

        <div className="flex items-center gap-5">
          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-5 sm:flex">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className={linkClass}>{l.label}</Link>
            ))}
          </nav>

          <ThemeToggle />

          {/* Mobile menu button */}
          <button
            className="text-muted transition-colors hover:text-ink sm:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} strokeWidth={1.5} /> : <Menu size={20} strokeWidth={1.5} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="mt-6 border-t border-rule sm:hidden">
          <ul>
            {links.map((l) => (
              <li key={l.href} className="border-b border-rule">
                <Link href={l.href} className="block py-3 text-base text-ink transition-colors hover:text-accent">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
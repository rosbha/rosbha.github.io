"use client";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains("dark")), []);
  return (
   <button
      aria-label="Toggle theme"
      type="button"
      className="rounded p-1 transition-colors hover:bg-muted/10"
      onClick={() => {
        document.documentElement.classList.toggle("dark");
        setDark(!dark);
      }}
    >
      {dark ? <Sun size={16} strokeWidth={1.5} /> : <Moon size={16} strokeWidth={1.5} />}
    </button>
  );

}

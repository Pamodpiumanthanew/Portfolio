"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import Link from "next/link";

export function Header() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b-0 border-white/5">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-2xl tracking-tight">
          Pamod<span className="text-primary">.P</span>
        </Link>
        <nav className="hidden md:flex gap-8 items-center border border-white/10 rounded-full px-6 py-2 bg-background/50 backdrop-blur-md shadow-sm">
          <Link href="#about" className="text-sm font-medium hover:text-primary transition-colors">About</Link>
          <Link href="#experience" className="text-sm font-medium hover:text-primary transition-colors">Experience</Link>
          <Link href="#projects" className="text-sm font-medium hover:text-primary transition-colors">Projects</Link>
          <Link href="#skills" className="text-sm font-medium hover:text-primary transition-colors">Skills</Link>
          <Link href="#contact" className="text-sm font-medium hover:text-primary transition-colors">Contact</Link>
        </nav>
        <div className="flex items-center">
          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-full bg-secondary/10 hover:bg-secondary/20 transition-colors"
              aria-label="Toggle Dark Mode"
            >
              {theme === "dark" ? <Sun size={20} className="text-accent" /> : <Moon size={20} className="text-primary" />}
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

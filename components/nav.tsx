"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Command } from "lucide-react";
import { navLinks, person } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { COMMAND_MENU_EVENT } from "@/components/command-menu";

function openCommandMenu() {
  window.dispatchEvent(new Event(COMMAND_MENU_EVENT));
}

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-40">
      <div
        className={cn(
          "absolute inset-0 transition-all duration-300",
          scrolled
            ? "border-b border-border bg-background/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      />
      <nav className="relative mx-auto flex h-16 max-w-[1100px] items-center justify-between gap-4 px-5 sm:px-8">
        <Link
          href="/"
          className="text-[15px] font-medium tracking-tight text-foreground transition-opacity duration-200 hover:opacity-70"
        >
          {person.name}
        </Link>

        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm transition-colors duration-200 hover:bg-hover",
                    isActive ? "text-foreground" : "text-muted hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={openCommandMenu}
            aria-label="Open command menu"
            className="group flex items-center gap-1.5 rounded-full border border-border px-2.5 py-1.5 text-xs text-muted transition-colors duration-200 hover:bg-hover hover:text-foreground"
          >
            <Command className="size-3.5" strokeWidth={1.75} aria-hidden />
            <span className="font-mono">K</span>
          </button>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}

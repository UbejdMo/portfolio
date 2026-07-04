"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { navLinks, person, socials } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";

const EASE = [0.22, 1, 0.36, 1] as const;

// The overlay menu also gets an explicit Home entry.
const menuLinks = [{ href: "/", label: "Home" }, ...navLinks] as const;

export function Nav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const burgerRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Close the menu when the route changes (state adjusted during render, not
  // in an effect, per react-hooks/set-state-in-effect).
  const [prevPath, setPrevPath] = useState(pathname);
  if (prevPath !== pathname) {
    setPrevPath(pathname);
    if (open) setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While open: lock body scroll, close on Escape or on growing past the
  // tablet breakpoint, and move focus into the menu. Focus returns to the
  // hamburger on close.
  useEffect(() => {
    if (!open) return;
    const burgerEl = burgerRef.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => {
      if (mq.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => firstLinkRef.current?.focus(), 60);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(t);
      burgerEl?.focus();
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Bar background — hidden while the menu is open so it blends in. */}
      <div
        className={cn(
          "absolute inset-0 transition-all duration-300",
          scrolled && !open
            ? "border-b border-border bg-background/70 backdrop-blur-xl"
            : "border-b border-transparent bg-transparent",
        )}
      />

      {/* Full-screen menu for phones & tablets */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: EASE }}
            className="fixed inset-0 flex flex-col bg-background/95 backdrop-blur-2xl lg:hidden"
          >
            <nav
              aria-label="Mobile"
              className="flex flex-1 flex-col justify-between overflow-y-auto px-6 pb-10 pt-28 sm:px-10"
            >
              <motion.ul
                initial="hidden"
                animate="show"
                variants={{
                  hidden: {},
                  show: {
                    transition: { staggerChildren: 0.06, delayChildren: 0.05 },
                  },
                }}
                className="divide-y divide-border border-y border-border"
              >
                {menuLinks.map((link, i) => {
                  const isActive =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <motion.li
                      key={link.href}
                      variants={{
                        hidden: { opacity: 0, y: 24 },
                        show: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.5, ease: EASE },
                        },
                      }}
                    >
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={link.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline justify-between gap-4 py-5"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-faint">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={cn(
                              "text-4xl font-medium leading-none tracking-[-0.03em] transition-colors duration-200 sm:text-5xl",
                              isActive
                                ? "text-foreground"
                                : "text-muted group-hover:text-foreground",
                            )}
                          >
                            {link.label}
                          </span>
                        </span>
                        <ArrowUpRight
                          className={cn(
                            "size-5 shrink-0 self-center transition-all duration-200",
                            isActive
                              ? "text-foreground"
                              : "text-faint group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-foreground",
                          )}
                          strokeWidth={1.5}
                          aria-hidden
                        />
                      </Link>
                    </motion.li>
                  );
                })}
              </motion.ul>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, ease: EASE, delay: 0.35 },
                }}
                className="mt-10 space-y-4"
              >
                <p className="text-sm text-muted">{person.availability}</p>
                <div className="flex flex-wrap gap-x-6 gap-y-2">
                  {socials
                    .filter((s) => s.kind !== "phone")
                    .map((s) => (
                      <a
                        key={s.kind}
                        href={s.href}
                        target={s.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          s.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="link-underline font-mono text-xs uppercase tracking-wider text-muted transition-colors duration-200 hover:text-foreground"
                      >
                        {s.label}
                      </a>
                    ))}
                </div>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bar content — stays above the overlay so the toggle stays reachable */}
      <nav
        aria-label="Primary"
        className="relative z-10 mx-auto flex h-16 max-w-[1100px] items-center justify-between gap-4 px-5 sm:px-8"
      >
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="text-[15px] font-medium tracking-tight text-foreground transition-opacity duration-200 hover:opacity-70"
        >
          {person.name}
        </Link>

        {/* Inline links on desktop only */}
        <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const isActive = pathname.startsWith(link.href);
            return (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "rounded-full px-3 py-1.5 text-sm transition-colors duration-200 hover:bg-hover",
                    isActive
                      ? "text-foreground"
                      : "text-muted hover:text-foreground",
                  )}
                >
                  {link.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* Hamburger — phones & tablets. 44×44 target, morphs into an X. */}
          <button
            ref={burgerRef}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid size-11 place-items-center rounded-full text-foreground transition-colors duration-200 hover:bg-hover lg:hidden"
          >
            <span className="relative block h-4 w-[18px]" aria-hidden>
              <motion.span
                animate={
                  open ? { rotate: 45, y: 0 } : { rotate: 0, y: -3.5 }
                }
                transition={{ duration: 0.3, ease: EASE }}
                className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-current"
              />
              <motion.span
                animate={
                  open ? { rotate: -45, y: 0 } : { rotate: 0, y: 3.5 }
                }
                transition={{ duration: 0.3, ease: EASE }}
                className="absolute left-0 top-1/2 h-[1.5px] w-full -translate-y-1/2 rounded-full bg-current"
              />
            </span>
          </button>
        </div>
      </nav>
    </header>
  );
}

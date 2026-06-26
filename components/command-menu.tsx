"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
} from "react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Download,
  Home,
  Mail,
  Moon,
  Sun,
  User,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { person, socials } from "@/lib/data";

type IconType = ComponentType<{ className?: string }>;

export const COMMAND_MENU_EVENT = "command-menu:open";

type Item = {
  id: string;
  label: string;
  group: string;
  icon: IconType;
  keywords?: string;
  perform: () => void;
};

export function CommandMenu() {
  const [open, setOpen] = useState(false);

  // Hotkey + open event. setState here lives in subscription callbacks, not in
  // the effect body, so it's safe.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(COMMAND_MENU_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(COMMAND_MENU_EVENT, onOpen);
    };
  }, []);

  return (
    <AnimatePresence>
      {open && <CommandPanel key="command-panel" onClose={() => setOpen(false)} />}
    </AnimatePresence>
  );
}

/**
 * Mounted only while the menu is open, so every open starts from clean state —
 * no reset effects required.
 */
function CommandPanel({ onClose }: { onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const { setTheme, resolvedTheme } = useTheme();
  const reduce = useReducedMotion();

  const run = useCallback(
    (fn: () => void) => {
      onClose();
      fn();
    },
    [onClose],
  );

  const items = useMemo<Item[]>(() => {
    const social = socials.filter((s) => s.kind !== "phone");
    const iconFor: Record<string, IconType> = {
      github: GithubIcon,
      linkedin: LinkedinIcon,
      email: Mail,
    };
    return [
      { id: "home", label: "Home", group: "Navigation", icon: Home, perform: () => router.push("/") },
      { id: "work", label: "Work", group: "Navigation", icon: ArrowRight, keywords: "projects", perform: () => router.push("/projects") },
      { id: "about", label: "About", group: "Navigation", icon: User, perform: () => router.push("/about") },
      { id: "experience", label: "Experience", group: "Navigation", icon: Briefcase, keywords: "timeline education", perform: () => router.push("/experience") },
      { id: "contact", label: "Contact", group: "Navigation", icon: Mail, perform: () => router.push("/contact") },
      {
        id: "theme",
        label: resolvedTheme === "dark" ? "Switch to light theme" : "Switch to dark theme",
        group: "Actions",
        icon: resolvedTheme === "dark" ? Sun : Moon,
        keywords: "dark mode appearance",
        perform: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
      { id: "cv", label: "Download CV", group: "Actions", icon: Download, keywords: "resume pdf", perform: () => window.open(person.cv, "_blank") },
      ...social.map((s) => ({
        id: s.kind,
        label: s.label,
        group: "Connect",
        icon: iconFor[s.kind] ?? Mail,
        keywords: s.handle,
        perform: () => window.open(s.href, s.kind === "email" ? "_self" : "_blank"),
      })),
    ];
  }, [router, setTheme, resolvedTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((i) =>
      `${i.label} ${i.keywords ?? ""} ${i.group}`.toLowerCase().includes(q),
    );
  }, [items, query]);

  // Lock scroll + focus the input on mount; restore on unmount. No setState.
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const t = window.setTimeout(() => inputRef.current?.focus(), 10);
    return () => {
      document.body.style.overflow = prev;
      window.clearTimeout(t);
    };
  }, []);

  // Keep the active item scrolled into view. No setState.
  useEffect(() => {
    const el = listRef.current?.querySelector<HTMLElement>(
      `[data-index="${active}"]`,
    );
    el?.scrollIntoView({ block: "nearest" });
  }, [active]);

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(a + 1, filtered.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(a - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const item = filtered[active];
      if (item) run(item.perform);
    } else if (e.key === "Escape") {
      e.preventDefault();
      onClose();
    }
  }

  let renderedGroup = "";

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex items-start justify-center p-4 pt-[12vh] sm:pt-[18vh]"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
    >
      <button
        type="button"
        aria-label="Close command menu"
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label="Command menu"
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-border bg-elevated shadow-2xl shadow-black/20"
        initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -8 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98, y: -8 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        onKeyDown={onKeyDown}
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          placeholder="Type a command or search…"
          className="w-full border-b border-border bg-transparent px-5 py-4 text-[15px] text-foreground outline-none placeholder:text-faint"
          aria-label="Search commands"
        />
        <div ref={listRef} className="max-h-[min(60vh,360px)] overflow-y-auto p-2">
          {filtered.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-muted">No results.</p>
          )}
          {filtered.map((item, i) => {
            const showHeader = item.group !== renderedGroup;
            renderedGroup = item.group;
            const Icon = item.icon;
            return (
              <div key={item.id}>
                {showHeader && (
                  <p className="px-3 pb-1 pt-3 font-mono text-[11px] uppercase tracking-wider text-faint">
                    {item.group}
                  </p>
                )}
                <button
                  type="button"
                  data-index={i}
                  onClick={() => run(item.perform)}
                  onMouseMove={() => setActive(i)}
                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                    i === active ? "bg-hover text-foreground" : "text-muted"
                  }`}
                >
                  <Icon className="size-4 shrink-0" />
                  <span className="flex-1">{item.label}</span>
                </button>
              </div>
            );
          })}
        </div>
      </motion.div>
    </motion.div>
  );
}

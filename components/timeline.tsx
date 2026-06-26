"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { Briefcase, GraduationCap, Plus } from "lucide-react";
import type { TimelineEntry } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <LayoutGroup>
      <ol className="relative ml-1 border-l border-border">
        {entries.map((entry, i) => (
          <TimelineItem key={`${entry.title}-${i}`} entry={entry} defaultOpen={i === 0} />
        ))}
      </ol>
    </LayoutGroup>
  );
}

function TimelineItem({
  entry,
  defaultOpen = false,
}: {
  entry: TimelineEntry;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const Icon = entry.kind === "work" ? Briefcase : GraduationCap;

  return (
    <li className="relative pb-8 pl-8 last:pb-0">
      <span
        className="absolute -left-[5px] top-1.5 size-2.5 rounded-full bg-foreground ring-4 ring-background"
        aria-hidden
      />
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="group/item w-full text-left"
      >
        <div className="flex items-baseline justify-between gap-4">
          <span className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-faint">
            <Icon className="size-3.5" strokeWidth={1.75} aria-hidden />
            {entry.kind === "work" ? "Work" : "Education"}
          </span>
          <Plus
            className={cn(
              "size-4 shrink-0 text-muted transition-transform duration-300",
              open && "rotate-45",
            )}
            strokeWidth={1.75}
            aria-hidden
          />
        </div>

        <h3 className="mt-2 text-lg font-medium text-foreground">
          {entry.title}
        </h3>
        <p className="mt-0.5 text-sm text-muted">
          {entry.org} · {entry.location}
        </p>
        <p className="mt-1 font-mono text-xs text-faint">
          {entry.period}
          {entry.meta ? ` · ${entry.meta}` : ""}
        </p>
        <p className="mt-3 max-w-prose text-sm text-muted">{entry.summary}</p>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <ul className="mt-4 max-w-prose space-y-2 border-l border-border pl-4">
              {entry.details.map((d) => (
                <li key={d} className="text-sm leading-relaxed text-muted">
                  {d}
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
  );
}

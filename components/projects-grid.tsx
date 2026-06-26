"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ProjectCard } from "@/components/project-card";
import {
  projectFilters,
  type Project,
  type ProjectFilter,
} from "@/lib/data";
import { cn } from "@/lib/utils";

export function ProjectsGrid({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState<ProjectFilter>("All");

  const visible = projects.filter(
    (p) => filter === "All" || (p.tags as readonly string[]).includes(filter),
  );

  return (
    <div>
      <div className="mb-10 flex flex-wrap gap-2">
        {projectFilters.map((f) => {
          const active = f === filter;
          return (
            <button
              key={f}
              type="button"
              onClick={() => setFilter(f)}
              aria-pressed={active}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-sm transition-colors duration-200",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border text-muted hover:bg-hover hover:text-foreground",
              )}
            >
              {f}
            </button>
          );
        })}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2"
      >
        <AnimatePresence mode="popLayout">
          {visible.map((p) => (
            <motion.div
              key={p.slug}
              layout
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            >
              <ProjectCard
                project={p}
                index={projects.indexOf(p)}
                aspect="aspect-[16/10]"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

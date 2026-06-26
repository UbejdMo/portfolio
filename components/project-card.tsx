"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import type { Project } from "@/lib/data";
import { cn } from "@/lib/utils";
import { ProjectVisual } from "@/components/project-visual";

export function ProjectCard({
  project,
  index,
  className,
  aspect = "aspect-[16/10]",
}: {
  project: Project;
  index: number;
  className?: string;
  aspect?: string;
}) {
  return (
    <Link
      href={`/projects/${project.slug}`}
      className={cn(
        "group relative flex flex-col gap-4 outline-none",
        className,
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden rounded-xl border border-border bg-elevated transition-colors duration-300 group-hover:border-foreground/20 group-focus-visible:border-foreground/30",
          aspect,
        )}
      >
        <motion.div
          layoutId={`project-visual-${project.slug}`}
          className="absolute inset-0"
        >
          {project.cover ? (
            <Image
              src={project.cover}
              alt={`${project.title} — screenshot`}
              fill
              sizes="(min-width: 768px) 55vw, 100vw"
              className="object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          ) : (
            <ProjectVisual
              title={project.title}
              index={index}
              className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
            />
          )}
        </motion.div>
      </div>

      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h3 className="flex items-center gap-1.5 text-base font-medium text-foreground">
            {project.title}
            <ArrowUpRight
              className="size-4 -translate-x-1 opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
              strokeWidth={2}
              aria-hidden
            />
          </h3>
          <p className="max-w-prose text-sm text-muted">{project.summary}</p>
        </div>
        <span className="shrink-0 font-mono text-xs text-faint">
          {project.year}
        </span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-muted"
          >
            {tech}
          </span>
        ))}
      </div>
    </Link>
  );
}

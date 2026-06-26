import type { ReactNode } from "react";
import { Reveal } from "@/components/reveal";

export function PageHeader({
  eyebrow,
  title,
  intro,
}: {
  eyebrow: string;
  title: string;
  intro?: ReactNode;
}) {
  return (
    <header className="max-w-2xl">
      <Reveal>
        <p className="font-mono text-xs uppercase tracking-widest text-faint">
          {eyebrow}
        </p>
      </Reveal>
      <Reveal delay={0.05}>
        <h1 className="mt-4 text-h1 text-balance text-foreground">{title}</h1>
      </Reveal>
      {intro && (
        <Reveal delay={0.1}>
          <div className="mt-6 text-pretty text-lg leading-relaxed text-muted">
            {intro}
          </div>
        </Reveal>
      )}
    </header>
  );
}

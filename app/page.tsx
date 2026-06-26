import { Hero } from "@/components/hero";
import { ProjectCard } from "@/components/project-card";
import { Reveal } from "@/components/reveal";
import { TextLink } from "@/components/text-link";
import { projects } from "@/lib/data";

export default function HomePage() {
  const featured = projects.filter((p) => p.featured);

  return (
    <>
      <Hero />

      {/* Selected work */}
      <section
        id="work"
        className="mx-auto max-w-[1100px] scroll-mt-24 px-5 py-24 sm:px-8 sm:py-32"
      >
        <Reveal className="mb-12 flex items-end justify-between gap-4">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-faint">
              Selected work
            </p>
            <h2 className="mt-3 text-h2 text-foreground">Things I&apos;ve built</h2>
          </div>
          <TextLink href="/projects" arrow className="shrink-0 text-sm text-muted">
            All projects
          </TextLink>
        </Reveal>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-12">
          <Reveal className="md:col-span-7">
            <ProjectCard project={featured[0]} index={0} aspect="aspect-[16/10]" />
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-5">
            <ProjectCard project={featured[1]} index={1} aspect="aspect-[16/11]" />
          </Reveal>
          <Reveal delay={0.12} className="md:col-span-12">
            <ProjectCard project={featured[2]} index={2} aspect="aspect-[16/6]" />
          </Reveal>
        </div>
      </section>

      {/* About preview */}
      <section className="mx-auto max-w-[1100px] px-5 py-24 sm:px-8 sm:py-32">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <Reveal className="md:col-span-3">
            <p className="font-mono text-xs uppercase tracking-widest text-faint">
              About
            </p>
          </Reveal>
          <div className="space-y-6 md:col-span-9">
            <Reveal>
              <p className="text-balance text-2xl leading-snug tracking-tight text-foreground sm:text-3xl">
                Computer Science graduate and Full-Stack Developer from Gjilan,
                Kosovo — most recently an intern at Giga Academy powered by
                Genpact.
              </p>
            </Reveal>
            <Reveal delay={0.05}>
              <p className="max-w-2xl text-pretty text-base leading-relaxed text-muted">
                I work across the stack with React, TypeScript, FastAPI,
                PostgreSQL, Node.js, and MongoDB — and I&apos;ve shipped several
                projects to production, from AI-assisted platforms to commercial
                websites. I care about the small things: motion that feels right,
                type that reads well, interfaces that stay out of the way.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <TextLink href="/about" arrow className="text-sm">
                More about me
              </TextLink>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

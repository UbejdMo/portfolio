import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, projects } from "@/lib/data";
import { Reveal } from "@/components/reveal";
import { ProjectVisual } from "@/components/project-visual";
import { TextLink } from "@/components/text-link";
import { GithubIcon } from "@/components/brand-icons";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    openGraph: { title: project.title, description: project.summary },
  };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = projects.findIndex((p) => p.slug === slug);
  const prev = projects[index - 1];
  const next = projects[index + 1];

  return (
    <article className="mx-auto max-w-[1100px] px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <Reveal>
        <TextLink href="/projects" className="text-sm text-muted">
          <span className="inline-flex items-center gap-1.5">
            <ArrowLeft className="size-4" strokeWidth={1.75} aria-hidden />
            All projects
          </span>
        </TextLink>
      </Reveal>

      <header className="mt-10 max-w-3xl">
        <Reveal>
          <div className="flex items-center gap-3 font-mono text-xs text-faint">
            <span>{project.year}</span>
            <span aria-hidden>·</span>
            <span className="uppercase tracking-wider">
              {project.tags.join(" / ")}
            </span>
          </div>
        </Reveal>
        <Reveal delay={0.05}>
          <h1 className="mt-4 text-h1 text-balance text-foreground">
            {project.title}
          </h1>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
            {project.description}
          </p>
        </Reveal>
        <Reveal delay={0.15}>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
            <span className="text-muted">{project.role}</span>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-foreground"
              >
                <span className="link-underline">Live site</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </a>
            )}
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-1.5 text-foreground"
            >
              <GithubIcon className="size-4" />
              <span className="link-underline">GitHub</span>
            </a>
          </div>
        </Reveal>
        <Reveal delay={0.2}>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </Reveal>
      </header>

      {/* Hero visual */}
      <Reveal delay={0.1} className="mt-12">
        <div className="relative aspect-[16/8] overflow-hidden rounded-2xl border border-border bg-elevated">
          {project.cover ? (
            <Image
              src={project.cover}
              alt={`${project.title} — cover screenshot`}
              fill
              priority
              sizes="(min-width: 1100px) 1100px, 100vw"
              className="object-cover"
            />
          ) : (
            <ProjectVisual title={project.title} index={index} />
          )}
        </div>
      </Reveal>

      {/* Body */}
      <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="space-y-12 md:col-span-8">
          <Section title="Overview">
            <div className="space-y-4">
              {project.overview.map((p) => (
                <p key={p} className="text-pretty leading-relaxed text-muted">
                  {p}
                </p>
              ))}
            </div>
          </Section>

          <Section title="What I learned">
            <ul className="space-y-3">
              {project.learned.map((l) => (
                <li
                  key={l}
                  className="flex gap-3 text-pretty leading-relaxed text-muted"
                >
                  <span className="mt-2.5 size-1 shrink-0 rounded-full bg-faint" />
                  {l}
                </li>
              ))}
            </ul>
          </Section>
        </div>

        <aside className="md:col-span-4">
          <Section title="Features">
            <ul className="space-y-3">
              {project.features.map((f) => (
                <li key={f} className="text-sm leading-relaxed text-muted">
                  {f}
                </li>
              ))}
            </ul>
          </Section>
        </aside>
      </div>

      {/* Screenshots (placeholder frames) */}
      <div className="mt-16">
        <Reveal>
          <p className="mb-6 font-mono text-xs uppercase tracking-widest text-faint">
            Screens
          </p>
        </Reveal>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {(project.screens && project.screens.length > 0
            ? project.screens
            : [null, null]
          ).map((src, n) => (
            <Reveal key={src ?? n} delay={n * 0.06}>
              <BrowserFrame url={project.live}>
                {src ? (
                  <div className="relative h-full w-full bg-elevated">
                    <Image
                      src={src}
                      alt={`${project.title} — screenshot ${n + 1}`}
                      fill
                      sizes="(min-width: 640px) 50vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                ) : (
                  <ProjectVisual title={project.title} index={index + n} />
                )}
              </BrowserFrame>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Prev / Next */}
      <nav className="mt-20 grid grid-cols-2 gap-4 border-t border-border pt-8">
        <div>
          {prev && (
            <Link
              href={`/projects/${prev.slug}`}
              className="group block"
            >
              <span className="flex items-center gap-1.5 font-mono text-xs text-faint">
                <ArrowLeft className="size-3.5" strokeWidth={1.75} aria-hidden />
                Previous
              </span>
              <span className="mt-1 block text-foreground transition-opacity duration-200 group-hover:opacity-70">
                {prev.title}
              </span>
            </Link>
          )}
        </div>
        <div className="text-right">
          {next && (
            <Link
              href={`/projects/${next.slug}`}
              className="group block"
            >
              <span className="flex items-center justify-end gap-1.5 font-mono text-xs text-faint">
                Next
                <ArrowRight className="size-3.5" strokeWidth={1.75} aria-hidden />
              </span>
              <span className="mt-1 block text-foreground transition-opacity duration-200 group-hover:opacity-70">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </nav>
    </article>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Reveal as="section">
      <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-faint">
        {title}
      </h2>
      {children}
    </Reveal>
  );
}

function BrowserFrame({
  url,
  children,
}: {
  url?: string;
  children: React.ReactNode;
}) {
  const host = url?.replace(/^https?:\/\//, "").replace(/\/$/, "");
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="flex items-center gap-2 border-b border-border px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="size-2 rounded-full bg-foreground/15" />
          <span className="size-2 rounded-full bg-foreground/15" />
        </span>
        {host && (
          <span className="ml-2 truncate rounded-md bg-hover px-2 py-0.5 font-mono text-[11px] text-faint">
            {host}
          </span>
        )}
      </div>
      <div className="aspect-[16/10]">{children}</div>
    </div>
  );
}

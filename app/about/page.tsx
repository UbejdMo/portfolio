import type { Metadata } from "next";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import {
  certifications,
  education,
  person,
  skillGroups,
} from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Timeline } from "@/components/timeline";
import { CertCard } from "@/components/cert-card";

export const metadata: Metadata = {
  title: "About",
  description:
    "Ubejd Morina — Computer Science graduate and Full-Stack Developer from Gjilan, Kosovo. Education, certifications, and skills.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader
        eyebrow="About"
        title="Building for the web, end to end."
      />

      {/* Bio + facts */}
      <section className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="space-y-5 md:col-span-8">
          <Reveal>
            <p className="text-pretty text-lg leading-relaxed text-foreground">
              I&apos;m Ubejd Morina, a Full-Stack Developer and Computer Science
              graduate from University &ldquo;Kadri Zeka&rdquo; in Gjilan, Kosovo
              — BSc in Software Engineering and Web Design, graduated March 2026
              with a GPA of 8.34/10.
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <p className="text-pretty leading-relaxed text-muted">
              I&apos;m hands-on with React, TypeScript, FastAPI, PostgreSQL,
              Node.js, and MongoDB, and I&apos;ve built and deployed multiple
              production projects. Most recently I completed a Full-Stack
              Developer internship with Giga Academy powered by Genpact
              (Mar–Jun 2026), where I helped ship the Fieldroute platform with a
              five-person Agile team.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="text-pretty leading-relaxed text-muted">
              I care about the details that make software feel considered:
              motion that respects the user, type that reads cleanly, and
              interfaces that get out of the way. I&apos;m currently open to
              junior roles and internships — remote or hybrid.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="md:col-span-4">
          <dl className="space-y-5 rounded-xl border border-border p-6">
            <Fact label="Born">{person.born}</Fact>
            <Fact label="Based in">{person.location}</Fact>
            <div>
              <dt className="font-mono text-xs uppercase tracking-wider text-faint">
                Languages
              </dt>
              <dd className="mt-2 space-y-1">
                {person.languages.map((l) => (
                  <p key={l.name} className="text-sm text-muted">
                    {l.name}{" "}
                    <span className="text-faint">· {l.level}</span>
                  </p>
                ))}
              </dd>
            </div>
          </dl>
        </Reveal>
      </section>

      {/* Education */}
      <Section eyebrow="Education" title="Where I studied">
        <Timeline entries={education} />
      </Section>

      {/* Certifications */}
      <Section
        eyebrow="Certifications"
        title="Courses & credentials"
        meta={`${certifications.length} certificates`}
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map((cert, i) => (
            <Reveal key={cert.title} delay={(i % 3) * 0.05}>
              <CertCard cert={cert} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section eyebrow="Skills" title="Tools I reach for">
        <div className="space-y-8">
          {skillGroups.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.04}>
              <div className="grid grid-cols-1 gap-3 border-t border-border pt-5 sm:grid-cols-12">
                <p className="font-mono text-xs uppercase tracking-wider text-faint sm:col-span-3">
                  {group.label}
                </p>
                <div className="flex flex-wrap gap-2 sm:col-span-9">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border px-3 py-1 text-sm text-muted transition-colors duration-200 hover:border-foreground/20 hover:text-foreground"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Diploma */}
      <Reveal className="mt-20">
        <a
          href={person.diploma}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center justify-between gap-6 rounded-xl border border-border p-6 transition-colors duration-300 hover:border-foreground/20 hover:bg-hover"
        >
          <div className="flex items-center gap-4">
            <GraduationCap
              className="size-7 text-muted transition-colors duration-300 group-hover:text-foreground"
              strokeWidth={1.5}
              aria-hidden
            />
            <div>
              <p className="font-medium text-foreground">
                BSc Computer Science — Diploma
              </p>
              <p className="text-sm text-muted">
                University &ldquo;Kadri Zeka&rdquo;, Gjilan · 180+6 ECTS
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-sm text-muted">
            <span className="link-underline hidden sm:inline">View diploma</span>
            <ArrowUpRight
              className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              strokeWidth={1.75}
              aria-hidden
            />
          </span>
        </a>
      </Reveal>
    </div>
  );
}

function Fact({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <dt className="font-mono text-xs uppercase tracking-wider text-faint">
        {label}
      </dt>
      <dd className="mt-1 text-sm text-muted">{children}</dd>
    </div>
  );
}

function Section({
  eyebrow,
  title,
  meta,
  children,
}: {
  eyebrow: string;
  title: string;
  meta?: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-24">
      <Reveal className="mb-10 flex items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-faint">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-h2 text-foreground">{title}</h2>
        </div>
        {meta && (
          <span className="shrink-0 font-mono text-xs text-faint">{meta}</span>
        )}
      </Reveal>
      {children}
    </section>
  );
}

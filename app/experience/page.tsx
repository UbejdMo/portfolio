import type { Metadata } from "next";
import { Download } from "lucide-react";
import { person, timeline } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { Timeline } from "@/components/timeline";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "The path so far — Ubejd Morina's work experience and education, from a full-stack internship to a BSc in Computer Science.",
};

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader
        eyebrow="Experience"
        title="The path so far"
        intro="Work and education, most recent first. Tap any entry to expand it."
      />

      <div className="mt-16 max-w-2xl">
        <Timeline entries={timeline} />
      </div>

      <Reveal className="mt-16">
        <a
          href={person.cv}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition-colors duration-200 hover:bg-hover"
        >
          Download full CV
          <Download className="size-4" strokeWidth={1.75} aria-hidden />
        </a>
      </Reveal>
    </div>
  );
}

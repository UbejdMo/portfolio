import type { Metadata } from "next";
import { PageHeader } from "@/components/page-header";
import { ProjectsGrid } from "@/components/projects-grid";
import { projects } from "@/lib/data";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected projects by Ubejd Morina — full-stack, frontend, and AI-assisted web applications.",
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader
        eyebrow="Work"
        title="Selected projects"
        intro="A few things I've designed, built, and shipped — from AI-assisted platforms to production business websites."
      />
      <div className="mt-16">
        <ProjectsGrid projects={projects} />
      </div>
    </div>
  );
}

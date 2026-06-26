import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { person, socials } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Reveal } from "@/components/reveal";
import { CopyEmail } from "@/components/copy-email";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with Ubejd Morina — ${person.email}. Open to junior roles and internships, remote or hybrid.`,
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 pb-24 pt-32 sm:px-8 sm:pt-40">
      <PageHeader
        eyebrow="Contact"
        title="Let's build something."
        intro={person.availability}
      />

      <Reveal className="mt-16">
        <CopyEmail />
      </Reveal>

      <section className="mt-20 grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <p className="mb-6 font-mono text-xs uppercase tracking-widest text-faint">
              Elsewhere
            </p>
          </Reveal>
          <ul className="divide-y divide-border border-y border-border">
            {socials.map((s, i) => (
              <Reveal as="li" key={s.kind} delay={i * 0.04}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    s.href.startsWith("http")
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="group flex items-center justify-between gap-4 py-4"
                >
                  <span className="text-foreground">{s.label}</span>
                  <span className="flex items-center gap-1.5 text-sm text-muted">
                    <span className="hidden sm:inline">{s.handle}</span>
                    <ArrowUpRight
                      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.75}
                      aria-hidden
                    />
                  </span>
                </a>
              </Reveal>
            ))}
          </ul>
        </div>

        <div className="md:col-span-7">
          <Reveal>
            <p className="mb-6 font-mono text-xs uppercase tracking-widest text-faint">
              Or send a message
            </p>
          </Reveal>
          <Reveal delay={0.05}>
            <ContactForm />
          </Reveal>
        </div>
      </section>
    </div>
  );
}

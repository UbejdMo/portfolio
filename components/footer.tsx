import { person, socials } from "@/lib/data";
import { LiveClock } from "@/components/live-clock";
import { TextLink } from "@/components/text-link";

export function Footer() {
  const year = new Date().getFullYear();
  const links = socials.filter((s) => s.kind !== "phone");

  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-8 px-5 py-12 sm:px-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-2">
          <p className="text-sm text-foreground">{person.name}</p>
          <p className="text-sm text-muted">
            © {year} · Built with Next.js &amp; Tailwind CSS
          </p>
          <p className="text-xs text-muted">
            <LiveClock />
          </p>
        </div>

        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {links.map((s) => (
            <TextLink key={s.kind} href={s.href} className="text-sm text-muted hover:text-foreground">
              {s.label}
            </TextLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}

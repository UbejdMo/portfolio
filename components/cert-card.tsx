import { FileText, ArrowUpRight } from "lucide-react";
import type { Certification } from "@/lib/data";

export function CertCard({ cert }: { cert: Certification }) {
  return (
    <a
      href={cert.file}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex h-full flex-col justify-between gap-6 rounded-xl border border-border p-5 transition-colors duration-300 hover:border-foreground/20 hover:bg-hover"
    >
      <div className="flex items-start justify-between gap-3">
        <FileText
          className="size-5 text-muted transition-colors duration-300 group-hover:text-foreground"
          strokeWidth={1.5}
          aria-hidden
        />
        <ArrowUpRight
          className="size-4 -translate-x-1 text-muted opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100"
          strokeWidth={2}
          aria-hidden
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-pretty text-[15px] font-medium leading-snug text-foreground">
          {cert.title}
        </h3>
        <p className="text-sm text-muted">
          {cert.issuer} · {cert.instructor}
        </p>
        <p className="font-mono text-xs text-faint">
          {cert.hours} · {cert.date}
        </p>
      </div>
    </a>
  );
}

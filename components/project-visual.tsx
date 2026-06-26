import { cn } from "@/lib/utils";

/**
 * Deterministic, on-brand abstract cover for a project. Intentionally a
 * designed placeholder (grayscale, type-led) — swap for real screenshots later.
 */
export function ProjectVisual({
  title,
  index,
  className,
}: {
  title: string;
  index: number;
  className?: string;
}) {
  const num = String(index + 1).padStart(2, "0");

  return (
    <div
      className={cn(
        "relative h-full w-full overflow-hidden bg-elevated",
        className,
      )}
      aria-hidden
    >
      {/* dot grid */}
      <div
        className="absolute inset-0 text-foreground/[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(currentColor 1px, transparent 1px)",
          backgroundSize: "22px 22px",
          backgroundPosition: `${index * 7}px ${index * 5}px`,
        }}
      />
      {/* soft glow */}
      <div
        className="absolute -right-1/4 -top-1/3 size-2/3 rounded-full opacity-60 blur-3xl"
        style={{ background: "var(--glow)" }}
      />
      {/* index + title */}
      <div className="absolute inset-0 flex flex-col justify-between p-6">
        <span className="font-mono text-xs text-faint">{num}</span>
        <span className="max-w-[80%] font-mono text-xs uppercase tracking-wider text-muted">
          {title}
        </span>
      </div>
      {/* oversized ghost numeral */}
      <span className="pointer-events-none absolute -bottom-6 right-2 select-none font-sans text-[7rem] font-medium leading-none tracking-tighter text-foreground/[0.04]">
        {num}
      </span>
    </div>
  );
}

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type TextLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  /** Show a small arrow; "up-right" for external-feeling links. */
  arrow?: boolean;
  external?: boolean;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

/**
 * Inline link with the origin-left animated underline. Renders an anchor for
 * external/protocol links and a Next <Link> for internal navigation.
 */
export function TextLink({
  href,
  children,
  className,
  arrow = false,
  external,
  ...rest
}: TextLinkProps) {
  const isExternal =
    external ??
    (href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:"));

  const content = (
    <span className="link-underline inline-flex items-center gap-0.5">
      {children}
      {arrow && (
        <ArrowUpRight
          className="size-[0.9em] translate-y-px transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
          aria-hidden
        />
      )}
    </span>
  );

  const classes = cn(
    "group/link inline-flex items-center text-foreground transition-colors duration-200",
    className,
  );

  if (isExternal) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes} {...rest}>
      {content}
    </Link>
  );
}

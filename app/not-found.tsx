import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[70vh] max-w-[1100px] flex-col items-start justify-center px-5 sm:px-8">
      <p className="font-mono text-xs uppercase tracking-widest text-faint">
        404
      </p>
      <h1 className="mt-4 text-h1 text-foreground">This page wandered off.</h1>
      <p className="mt-4 max-w-md text-pretty leading-relaxed text-muted">
        The page you&apos;re looking for doesn&apos;t exist or has moved.
      </p>
      <Link
        href="/"
        className="group mt-8 inline-flex items-center gap-2 text-sm text-foreground"
      >
        <ArrowLeft
          className="size-4 transition-transform duration-200 group-hover:-translate-x-0.5"
          strokeWidth={1.75}
          aria-hidden
        />
        <span className="link-underline">Back home</span>
      </Link>
    </div>
  );
}

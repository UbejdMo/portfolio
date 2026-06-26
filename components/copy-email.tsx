"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { toast } from "sonner";
import { person } from "@/lib/data";

export function CopyEmail() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
      toast.success("Email copied to clipboard");
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error("Couldn't copy — please copy it manually");
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      <a
        href={`mailto:${person.email}`}
        className="group inline-block max-w-full"
      >
        <span className="link-underline break-all text-3xl font-medium tracking-tight text-foreground sm:text-5xl">
          {person.email}
        </span>
      </a>
      <button
        type="button"
        onClick={copy}
        className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors duration-200 hover:bg-hover hover:text-foreground"
      >
        {copied ? (
          <Check className="size-4" strokeWidth={2} aria-hidden />
        ) : (
          <Copy className="size-4" strokeWidth={1.75} aria-hidden />
        )}
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
}

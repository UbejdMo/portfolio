"use client";

import { useTheme } from "next-themes";
import { Toaster as Sonner } from "sonner";

export function Toaster() {
  const { resolvedTheme } = useTheme();
  return (
    <Sonner
      position="bottom-right"
      theme={(resolvedTheme as "light" | "dark") ?? "dark"}
      toastOptions={{
        classNames: {
          toast:
            "!rounded-xl !border !border-border !bg-elevated !text-foreground !font-sans",
          description: "!text-muted",
        },
      }}
    />
  );
}

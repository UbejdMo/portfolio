"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

/**
 * Stateless toggle: both icons render identically on server and client, and
 * the `.dark` class (set by next-themes) drives a CSS morph between them — so
 * there's no hydration mismatch and no setState-in-effect.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
      className="relative grid size-9 place-items-center rounded-full text-muted transition-colors duration-200 hover:bg-hover hover:text-foreground"
    >
      <Sun
        className="size-[18px] rotate-0 scale-100 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:-rotate-90 dark:scale-0"
        strokeWidth={1.75}
        aria-hidden
      />
      <Moon
        className="absolute size-[18px] rotate-90 scale-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] dark:rotate-0 dark:scale-100"
        strokeWidth={1.75}
        aria-hidden
      />
    </button>
  );
}

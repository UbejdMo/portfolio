"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

/**
 * Back-to-top button. Appears once the page is scrolled past a threshold and
 * smoothly returns to the top on click (instant if reduced motion is on).
 */
export function ScrollToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function toTop() {
    // Custom rAF scroll: native smooth-scroll is forced to "instant" by the
    // browser when the OS has Reduced Motion on, so we animate it ourselves.
    const start = window.scrollY;
    if (start <= 0) return;
    const duration = Math.min(900, Math.max(350, start * 0.6));
    const startTime = performance.now();
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      window.scrollTo(0, Math.round(start * (1 - easeInOutCubic(t))));
      if (t < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          aria-label="Scroll to top"
          onClick={toTop}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-40 grid size-11 place-items-center rounded-full border border-border bg-background/70 text-muted backdrop-blur-xl transition-colors duration-200 hover:bg-hover hover:text-foreground sm:bottom-8 sm:right-8"
        >
          <ArrowUp className="size-5" strokeWidth={1.75} aria-hidden />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

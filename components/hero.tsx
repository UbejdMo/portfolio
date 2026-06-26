"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowDown, Download } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { person } from "@/lib/data";
import { Spotlight } from "@/components/spotlight";
import { Magnetic } from "@/components/magnetic";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };
  const item = {
    hidden: { opacity: 0, y: 16 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
  };

  return (
    <section
      ref={ref}
      className="relative flex min-h-[88vh] items-center overflow-hidden"
    >
      <Spotlight />
      <motion.div
        style={{ y, opacity }}
        className="mx-auto w-full max-w-[1100px] px-5 sm:px-8"
      >
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl">
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-2 font-mono text-xs text-muted"
          >
            <span className="relative flex size-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-foreground/40" />
              <span className="relative inline-flex size-2 rounded-full bg-foreground/70" />
            </span>
            Open to junior roles &amp; internships
          </motion.p>

          <motion.h1
            variants={item}
            className="text-balance font-medium leading-[0.95] tracking-[-0.04em] text-foreground"
            style={{ fontSize: "clamp(2.75rem, 9vw, 6rem)" }}
          >
            {person.name}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-pretty text-lg leading-relaxed text-muted sm:text-xl"
          >
            Full-Stack Developer building thoughtful, fast web applications.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-3">
            <Magnetic>
              <Link
                href="#work"
                className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity duration-200 hover:opacity-90"
              >
                View work
                <ArrowDown className="size-4" strokeWidth={2} aria-hidden />
              </Link>
            </Magnetic>
            <Magnetic>
              <a
                href={person.cv}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm text-foreground transition-colors duration-200 hover:bg-hover"
              >
                Download CV
                <Download className="size-4" strokeWidth={1.75} aria-hidden />
              </a>
            </Magnetic>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}

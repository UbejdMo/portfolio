"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * Delegates reduced-motion handling to Framer at animation time, identically on
 * server and client. Components must NOT branch their rendered output on
 * useReducedMotion(), or SSR and hydration diverge.
 */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

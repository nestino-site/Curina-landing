"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { easeEditorial } from "@/lib/motion";

type Props = {
  children: ReactNode;
  className?: string;
};

/**
 * Parent viewport gate for orchestrated viz children (line → nodes → caption).
 * Children should use their own motion with delays relative to this container entering view.
 */
export function SequenceReveal({ children, className }: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, ease: easeEditorial }}
    >
      {children}
    </motion.div>
  );
}

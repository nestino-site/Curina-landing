"use client";

import { motion, useReducedMotion } from "framer-motion";

function LinenGrainSvg() {
  return (
    <svg
      className="h-full w-full"
      viewBox="0 0 800 500"
      preserveAspectRatio="none"
      aria-hidden
    >
      <g stroke="#1c1b17" strokeWidth={0.32} fill="none" strokeLinecap="round">
        {Array.from({ length: 22 }).map((_, i) => (
          <path key={i} d={`M ${-40 + i * 38} 0 Q ${120 + i * 22} 180 ${40 + i * 36} 520`} />
        ))}
      </g>
      <g opacity={0.5} stroke="#1c1b17" strokeWidth={0.26} fill="none" strokeLinecap="round">
        {Array.from({ length: 20 }).map((_, i) => (
          <path key={`r-${i}`} d={`M ${-60 + i * 42} 520 Q ${200 + i * 18} 260 ${20 + i * 40} 0`} />
        ))}
      </g>
    </svg>
  );
}

/**
 * Slow, editorial “living paper” motion: linen grain breathes + a glancing light drift.
 * Respects prefers-reduced-motion.
 */
export function HeroSurfaceEffects() {
  const reduce = useReducedMotion();

  const editorialEase = [0.22, 1, 0.36, 1] as const;

  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-multiply"
        initial={false}
        animate={reduce ? { opacity: 0.15 } : { opacity: [0.1, 0.2, 0.11, 0.18, 0.1] }}
        transition={
          reduce
            ? { duration: 0 }
            : { duration: 20, repeat: Infinity, ease: editorialEase, times: [0, 0.25, 0.5, 0.78, 1] }
        }
      >
        <LinenGrainSvg />
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 overflow-hidden mix-blend-soft-light"
        initial={false}
        animate={reduce ? { opacity: 0.35 } : { opacity: [0.28, 0.42, 0.3, 0.4, 0.28] }}
        transition={
          reduce ? { duration: 0 } : { duration: 24, repeat: Infinity, ease: "easeInOut", delay: 0.4 }
        }
      >
        <motion.div
          className="absolute left-[-25%] top-[-20%] h-[140%] w-[150%] bg-[radial-gradient(ellipse_42%_38%_at_50%_50%,rgba(255,252,248,0.38)_0%,rgba(245,241,234,0.08)_42%,transparent_72%)]"
          initial={false}
          animate={
            reduce
              ? { x: "0%", y: "0%" }
              : { x: ["-4%", "5%", "-2%", "4%", "-4%"], y: ["1%", "-2%", "2%", "-1%", "1%"] }
          }
          transition={
            reduce
              ? { duration: 0 }
              : { duration: 28, repeat: Infinity, ease: editorialEase }
          }
        />
      </motion.div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bone/25 mix-blend-multiply"
        initial={false}
        animate={reduce ? { opacity: 0.5 } : { opacity: [0.42, 0.58, 0.45, 0.55, 0.42] }}
        transition={
          reduce ? { duration: 0 } : { duration: 18, repeat: Infinity, ease: "easeInOut", delay: 0.2 }
        }
      />
    </>
  );
}

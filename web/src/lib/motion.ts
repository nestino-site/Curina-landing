import { useReducedMotion } from "framer-motion";

/** Shared editorial easing; matches Reveal and viz */
export const easeEditorial: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const fadeRise = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
} as const;

export const drawIn = {
  initial: { pathLength: 0 },
  animate: { pathLength: 1 },
} as const;

/** Stagger delay for step `i` (seconds) */
export function sequence(stepSeconds: number, index: number) {
  return index * stepSeconds;
}

export function useReducedMotionSafe() {
  return useReducedMotion() ?? false;
}

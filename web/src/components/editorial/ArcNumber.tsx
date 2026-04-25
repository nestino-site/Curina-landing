"use client";

import { motion, useReducedMotion } from "framer-motion";
import { editorialColors } from "@/components/editorial/colors";
import { easeEditorial } from "@/lib/motion";

type Props = {
  value: string;
  caption: string;
};

const ARC_DURATION = 1.15;

export function ArcNumber({ value, caption }: Props) {
  const reduce = useReducedMotion() ?? false;
  const { stroke, accent } = editorialColors;
  const w = 200;
  const h = 72;
  const cx = w / 2;
  const cy = h;
  const r = 56;
  const arcEndX = cx + r;
  const arcEndY = cy;
  const tickLen = 5;

  return (
    <figure className="text-center max-w-xs mx-auto md:mx-0">
      <div className="flex flex-col items-center">
        <svg viewBox={`0 0 ${w} ${h}`} className="w-48 h-[4.5rem]" aria-hidden>
          <motion.path
            d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`}
            fill="none"
            stroke={stroke}
            strokeWidth={0.6}
            opacity={0.22}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: ARC_DURATION, ease: easeEditorial }}
          />
          <motion.line
            x1={arcEndX}
            y1={arcEndY - tickLen}
            x2={arcEndX}
            y2={arcEndY}
            stroke={accent}
            strokeWidth={0.85}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.28,
              delay: reduce ? 0 : ARC_DURATION + 0.05,
              ease: easeEditorial,
            }}
          />
        </svg>
        <motion.p
          className="font-display text-[clamp(2.25rem,5vw,3rem)] leading-none text-anthracite num-oldstyle -mt-10"
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.5,
            delay: reduce ? 0 : ARC_DURATION + 0.22,
            ease: easeEditorial,
          }}
        >
          {value}
        </motion.p>
      </div>
      <figcaption className="font-sans text-stone text-sm mt-5 max-w-[24ch] mx-auto leading-relaxed">{caption}</figcaption>
    </figure>
  );
}

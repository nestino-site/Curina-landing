"use client";

import { motion, useReducedMotion } from "framer-motion";
import { editorialColors } from "@/components/editorial/colors";
import { easeEditorial, sequence } from "@/lib/motion";

const svgFont = { fontFamily: "var(--font-sans), system-ui, sans-serif" } as const;

function Timeline({
  label,
  marks,
  useAccent,
  showScale,
  envelope,
}: {
  label: string;
  marks: number[];
  useAccent: boolean;
  showScale?: boolean;
  envelope?: boolean;
}) {
  const reduce = useReducedMotion() ?? false;
  const { stroke, accent, mutedLabel } = editorialColors;
  const w = 320;
  const h = showScale ? 58 : 48;
  const y = 22;
  const x1 = 8;
  const x2 = w - 8;
  const baselineD = `M ${x1} ${y} L ${x2} ${y}`;
  const LINE_MS = 0.55;

  const sorted = [...marks].sort((a, b) => a - b);
  const envLeft = sorted[0] ?? x1;
  const envRight = sorted[sorted.length - 1] ?? x2;

  return (
    <figure className="w-full max-w-md">
      <figcaption className="font-sans text-stone text-xs tracking-[0.14em] mb-3">{label}</figcaption>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" aria-hidden>
        {envelope ? (
          <path
            d={`M ${envLeft} ${y + 8} L ${envRight} ${y + 8} L ${envRight} ${y - 10} L ${envLeft} ${y - 10} Z`}
            fill={accent}
            opacity={0.06}
          />
        ) : null}
        <motion.path
          d={baselineD}
          fill="none"
          stroke={stroke}
          strokeWidth={0.75}
          opacity={0.35}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: LINE_MS, ease: easeEditorial }}
        />
        {marks.map((x, i) => (
          <motion.line
            key={i}
            x1={x}
            y1={y - 6}
            x2={x}
            y2={y + 6}
            stroke={useAccent && i === 1 ? accent : stroke}
            strokeWidth={0.9}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 0.45,
              delay: reduce ? 0 : LINE_MS + sequence(0.09, i),
              ease: easeEditorial,
            }}
          />
        ))}
        {showScale ? (
          <g fill={mutedLabel} style={{ ...svgFont, fontSize: 8, fontVariantNumeric: "oldstyle-nums" }}>
            <text x={8} y={h - 2}>
              0
            </text>
            <text x={w / 2} y={h - 2} textAnchor="middle">
              Months between deliberate touchpoints
            </text>
            <text x={w - 8} y={h - 2} textAnchor="end">
              14+
            </text>
          </g>
        ) : null}
      </svg>
    </figure>
  );
}

type Props = {
  showScale?: boolean;
};

export function SilencePunctuation({ showScale = false }: Props) {
  const width = 320;
  const baseline = [width * 0.18, width * 0.52, width * 0.88];
  const curina = [width * 0.14, width * 0.36, width * 0.58, width * 0.76, width * 0.9];
  return (
    <div className="grid gap-12 md:grid-cols-2 md:gap-8">
      <Timeline label="Without an intelligence layer" marks={baseline} useAccent={false} showScale={showScale} />
      <Timeline label="With Curina (still quiet)" marks={curina} useAccent showScale={showScale} envelope />
    </div>
  );
}

"use client";

import { motion } from "framer-motion";
import { editorialColors } from "@/components/editorial/colors";
import { easeEditorial } from "@/lib/motion";

const svgFont = { fontFamily: "var(--font-sans), system-ui, sans-serif" } as const;

export function DensityOverTime() {
  const { stroke, mutedLabel, grid } = editorialColors;

  const w = 360;
  const h = 100;
  const axisH = 18;
  const cols = 18;
  const rows = 5;
  const dots: { cx: number; cy: number; delay: number; dense: boolean; i: number }[] = [];
  let idx = 0;
  for (let c = 0; c < cols; c++) {
    const phase = c / cols;
    for (let r = 0; r < rows; r++) {
      const jitter = (Math.sin(c * 0.7 + r) + 1) * 0.35;
      const dense = phase > 0.35;
      const pseudo = ((c * 17 + r * 31) % 100) / 100;
      const show = dense ? true : pseudo > 0.45;
      if (!show) continue;
      dots.push({
        cx: 16 + c * ((w - 32) / (cols - 1)),
        cy: 14 + r * ((h - 28) / (rows - 1)) + jitter,
        delay: c * 0.055,
        dense,
        i: idx++,
      });
    }
  }

  return (
    <figure className="w-full max-w-lg">
      <figcaption className="font-sans text-stone text-xs tracking-[0.14em] mb-3">Graph density over partnership months</figcaption>
      <svg viewBox={`0 0 ${w} ${h + axisH}`} className="w-full h-auto" aria-hidden>
        <line x1={16} y1={h - 2} x2={w - 16} y2={h - 2} stroke={grid} strokeWidth={0.5} />
        {dots.map((d) => (
          <motion.circle
            key={d.i}
            cx={d.cx}
            cy={d.cy}
            r={d.dense ? 1.6 : 1.1}
            fill={stroke}
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: d.dense ? 0.55 : 0.22, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: d.delay, ease: easeEditorial }}
          />
        ))}
        <g fill={mutedLabel} style={{ ...svgFont, fontSize: 8, fontVariantNumeric: "oldstyle-nums" }}>
          <text x={16} y={h + 12}>
            Month 0
          </text>
          <text x={w / 2} y={h + 12} textAnchor="middle">
            Partnership timeline →
          </text>
          <text x={w - 16} y={h + 12} textAnchor="end">
            18+
          </text>
        </g>
      </svg>
    </figure>
  );
}

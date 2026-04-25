"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useId } from "react";
import { editorialColors } from "@/components/editorial/colors";
import { easeEditorial, sequence } from "@/lib/motion";

const svgFont = { fontFamily: "var(--font-sans), system-ui, sans-serif" } as const;

type Props = {
  showAxis?: boolean;
};

export function BeforeAfter({ showAxis = false }: Props) {
  const reduce = useReducedMotion() ?? false;
  const gradId = `beforeAfterArea-${useId().replace(/:/g, "")}`;
  const { stroke, accent, mutedLabel, grid } = editorialColors;

  const w = 360;
  const h = showAxis ? 132 : 120;
  const pad = 24;
  const baseY = h - pad - 8;
  const topY = pad + 14;
  const baselineY = (t: number) => baseY - t * (baseY - topY);
  const cacBefore = [
    { x: pad, y: baselineY(0.85) },
    { x: pad + 100, y: baselineY(0.78) },
    { x: pad + 200, y: baselineY(0.72) },
    { x: w - pad, y: baselineY(0.68) },
  ];
  const cacAfter = [
    { x: pad, y: baselineY(0.82) },
    { x: pad + 100, y: baselineY(0.45) },
    { x: pad + 200, y: baselineY(0.32) },
    { x: w - pad, y: baselineY(0.22) },
  ];
  const pathLine = (pts: { x: number; y: number }[]) =>
    pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const areaPath = (() => {
    const pts = cacAfter;
    let d = `M ${pts[0].x} ${baseY} L ${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i < pts.length; i++) {
      d += ` L ${pts[i].x} ${pts[i].y}`;
    }
    d += ` L ${pts[pts.length - 1].x} ${baseY} Z`;
    return d;
  })();

  const last = cacAfter[cacAfter.length - 1];
  const gridX1 = pad + 100;
  const gridX2 = pad + 200;

  return (
    <figure className="w-full max-w-lg">
      <figcaption className="font-sans text-stone text-xs tracking-[0.14em] mb-4">
        Illustrative CAC trajectory (directional)
      </figcaption>
      <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Two curves showing reduced acquisition cost over time">
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.14" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {showAxis ? (
          <>
            <line x1={gridX1} y1={topY} x2={gridX1} y2={baseY} stroke={grid} strokeWidth={0.6} />
            <line x1={gridX2} y1={topY} x2={gridX2} y2={baseY} stroke={grid} strokeWidth={0.6} />
            <g stroke={stroke} strokeWidth={0.4} opacity={0.2}>
              <line x1={pad} y1={topY} x2={pad} y2={baseY} />
              <line x1={pad} y1={baseY} x2={w - pad} y2={baseY} strokeDasharray="3 3" />
            </g>
          </>
        ) : null}
        {showAxis ? (
          <g fill={mutedLabel} style={{ ...svgFont, fontSize: 8 }}>
            <text x={pad} y={topY - 4}>
              Higher cost
            </text>
            <text x={pad} y={baseY + 12}>
              Time
            </text>
            <text x={w - pad - 2} y={baseY + 12} textAnchor="end">
              →
            </text>
          </g>
        ) : null}
        <motion.path
          d={areaPath}
          fill={`url(#${gradId})`}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.9, ease: easeEditorial }}
        />
        <text x={pad} y={18} fill={stroke} style={{ ...svgFont, fontSize: 10 }}>
          Before
        </text>
        <motion.path
          d={pathLine(cacBefore)}
          fill="none"
          stroke={stroke}
          strokeWidth={0.9}
          opacity={0.45}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: easeEditorial }}
        />
        <text x={pad + 52} y={18} fill={accent} style={{ ...svgFont, fontSize: 10 }}>
          After
        </text>
        <motion.path
          d={pathLine(cacAfter)}
          fill="none"
          stroke={accent}
          strokeWidth={1}
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.15, ease: easeEditorial }}
        />
        <motion.circle
          cx={last.x}
          cy={last.y}
          r={2.2}
          fill={accent}
          initial={{ opacity: 0, scale: 0 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{
            duration: 0.35,
            delay: reduce ? 0 : 1.2 + 0.15 + sequence(0.05, 3),
            ease: easeEditorial,
          }}
        />
      </svg>
    </figure>
  );
}

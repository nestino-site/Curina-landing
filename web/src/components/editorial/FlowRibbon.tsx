"use client";

import { motion, useReducedMotion } from "framer-motion";
import { editorialColors } from "@/components/editorial/colors";
import { SequenceReveal } from "@/components/editorial/SequenceReveal";
import { easeEditorial, sequence } from "@/lib/motion";

const svgFont = { fontFamily: "var(--font-sans), system-ui, sans-serif" } as const;

function catmullRomPath(pts: { x: number; y: number }[]): string {
  if (pts.length === 0) return "";
  if (pts.length === 1) return `M ${pts[0].x} ${pts[0].y}`;
  let d = `M ${pts[0].x} ${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i === 0 ? 0 : i - 1];
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const p3 = pts[Math.min(i + 2, pts.length - 1)];
    const cp1x = p1.x + (p2.x - p0.x) / 6;
    const cp1y = p1.y + (p2.y - p0.y) / 6;
    const cp2x = p2.x - (p3.x - p1.x) / 6;
    const cp2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${cp1x} ${cp1y} ${cp2x} ${cp2y} ${p2.x} ${p2.y}`;
  }
  return d;
}

const defaultSteps = [
  { label: "Inputs", note: "Whispers, behavior, conversations, metadata" },
  { label: "Profile", note: "Living taste graph and companions" },
  { label: "Status", note: "Silence, drift, how close the occasion is" },
  { label: "Triggers", note: "Gestures scored, then gated" },
  { label: "Activities", note: "Humans send. Outcomes feed back in." },
];

type Props = {
  /** When true, shows one-line notes under each step label. */
  annotated?: boolean;
};

const LINE_DURATION = 1.45;

export function FlowRibbon({ annotated = false }: Props) {
  const reduce = useReducedMotion() ?? false;
  const { stroke, mutedLabel, signalSoft } = editorialColors;

  const w = annotated ? 440 : 400;
  const h = annotated ? 64 : 56;
  const bottomPad = annotated ? 92 : 26;
  const steps = defaultSteps;
  const n = steps.length;
  const columnGap = n > 1 ? (w - 40) / (n - 1) : w - 40;
  const columnWidth = Math.max(68, Math.floor(columnGap) - 8);
  const points: { x: number; y: number }[] = [];
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const x = 20 + t * (w - 40);
    const y = h / 2 + Math.sin(t * Math.PI) * 10;
    points.push({ x, y });
  }
  const curveD = catmullRomPath(points);

  return (
    <figure className="w-full max-w-2xl">
      <figcaption className="font-sans text-stone text-xs tracking-[0.14em] mb-4">Engine loop</figcaption>
      <SequenceReveal>
        <svg
          viewBox={`0 0 ${w} ${h + bottomPad}`}
          className="w-full h-auto overflow-visible"
          role="img"
          aria-label="Flow from inputs through profile and status to triggers and activities"
        >
          <motion.path
            d={curveD}
            fill="none"
            stroke={stroke}
            strokeWidth={0.85}
            initial={{ pathLength: 0 }}
            whileInView={{ pathLength: 1 }}
            viewport={{ once: true }}
            transition={{ duration: LINE_DURATION, ease: easeEditorial }}
          />
          {!reduce ? (
            <motion.path
              d={curveD}
              fill="none"
              stroke={signalSoft}
              strokeWidth={0.95}
              strokeLinecap="round"
              strokeDasharray="8 22"
              initial={{ strokeDashoffset: 0 }}
              animate={{ strokeDashoffset: -120 }}
              transition={{ duration: 7.5, repeat: Infinity, ease: "linear" }}
            />
          ) : null}
          {points.map((p, i) => (
            <motion.circle
              key={steps[i].label}
              cx={p.x}
              cy={p.y}
              r={2}
              fill={stroke}
              initial={{ opacity: 0, scale: 0.6 }}
              whileInView={{ opacity: 0.88, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.4,
                ease: easeEditorial,
                delay: LINE_DURATION + sequence(0.1, i),
              }}
            />
          ))}
          {!annotated
            ? points.map((p, i) => (
                <text
                  key={`l-${steps[i].label}`}
                  x={p.x}
                  y={h + 18}
                  textAnchor="middle"
                  fill={mutedLabel}
                  style={{ ...svgFont, fontSize: 9, letterSpacing: "0.06em" }}
                >
                  {steps[i].label}
                </text>
              ))
            : null}
          {annotated
            ? points.map((p, i) => (
                <foreignObject
                  key={`col-${steps[i].label}`}
                  x={p.x - columnWidth / 2}
                  y={h + 4}
                  width={columnWidth}
                  height={bottomPad - 12}
                >
                  {/* XHTML namespace required for HTML inside SVG foreignObject */}
                  <div
                    className="flex h-full flex-col items-center justify-start text-center leading-snug"
                    style={svgFont}
                    {...({ xmlns: "http://www.w3.org/1999/xhtml" } as object)}
                  >
                    <span
                      className="text-[9px] font-medium uppercase tracking-[0.08em]"
                      style={{ color: mutedLabel }}
                    >
                      {steps[i].label}
                    </span>
                    <span className="mt-1.5 text-[8px] font-normal leading-snug" style={{ color: mutedLabel }}>
                      {steps[i].note}
                    </span>
                  </div>
                </foreignObject>
              ))
            : null}
        </svg>
      </SequenceReveal>
    </figure>
  );
}

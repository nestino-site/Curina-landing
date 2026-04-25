"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useMemo, useState } from "react";
import { easeEditorial, sequence } from "@/lib/motion";

type ExpandableNode = {
  id: string;
  title: string;
  subtitle: string;
  summary: string;
  details: string;
};

const inputs: ExpandableNode[] = [
  {
    id: "whispers",
    title: "Whispers",
    subtitle: "Chef, Driver, Gardener, Riding Coach, Travel Advisor",
    summary: "One-tap signal capture from frontline staff.",
    details:
      "One tap, one sentence from any role on shift. Chef, driver, gardener, riding coach, travel advisor - each observation lands in the graph in under fifteen seconds with no form, no category, no tag. The LLM pipeline handles structuring.",
  },
  {
    id: "behavior",
    title: "Online Behavior",
    subtitle: "Dwell, abandoned searches, filter deltas",
    summary: "High-intent digital traces with context.",
    details:
      "Browsing dwell, abandoned searches, filter changes between sessions, device shifts, email reply latency. A search paused on Kyoto for three minutes is more signal than a direct booking inquiry. Hard refusals are weighted identically to strong positive signals.",
  },
  {
    id: "experience",
    title: "Past Experiences",
    subtitle: "Stays, declines, outcomes, corrections",
    summary: "Every accepted or rejected gesture feeds learning.",
    details:
      "Every stay, every declined gesture, every un-booked shortlist. A slow reply is cadence data; an ignored suggestion is a negative embedding. Silent corrections from misfired surprises also feed the model.",
  },
  {
    id: "companions",
    title: "Companions",
    subtitle: "Partner, family, friends, decision roles",
    summary: "Group context before personalization.",
    details:
      "Partner, children, parents, recurring travel companions - each with their own profile node. The edges between nodes carry decision roles: who chooses the wine, who selects the destination, whose silence signals discomfort. The group's experience is the composition of its members.",
  },
];

const engineOne: ExpandableNode = {
  id: "engine-1",
  title: "AI Engine 1 - Profile Builder",
  subtitle: "Extraction and graph write layer",
  summary: "Turns raw fragments into a living taste graph.",
  details:
    "An NLP pipeline extracts entities, preferences, constraints, and companion relationships from each raw input. It embeds taste vectors with configurable half-lives so stale signals decay gracefully. When recent inputs diverge from the historical profile, a drift flag surfaces for the concierge to address rather than for the model to guess about.",
};

const profileNode: ExpandableNode = {
  id: "profile",
  title: "Living Profile",
  subtitle: "Always-on guest state",
  summary: "Preferences, constraints, companion edges, and cadence state.",
  details:
    "A unified graph for this guest: preference embeddings, hard nos, companion edges with decision-role weights, life-phase inferences (flagged for human verification before any outbound action), current cadence state, and taste trajectory (stable / emerging / drifting). Never finalized - always in draft.",
};

const engineTwo: ExpandableNode = {
  id: "engine-2",
  title: "AI Engine 2 - Trigger Engine",
  subtitle: "Scoring and governance layer",
  summary: "Scores candidates and enforces luxury-safe gates.",
  details:
    "Scores every candidate trigger on three axes: ROI (estimated repeat probability lift or referral value), action cost (delivery complexity, sourcing effort, staff time), and felt customer value (projected emotional resonance based on profile depth). Then applies four gates: cadence governor (hard ceiling per quarter), sensitivity gate (life-phase inferences need human sign-off), architectural fit (does this continue the existing narrative?), and staff-voice adapter (routes to the right human, drafts in their idiom).",
};

function ExpandPanel({ show, text }: { show: boolean; text: string }) {
  return (
    <AnimatePresence initial={false}>
      {show ? (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.35, ease: easeEditorial }}
          className="overflow-hidden"
        >
          <p className="mt-3 border-l border-accent/30 pl-3 font-sans text-sm leading-relaxed text-stone">{text}</p>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Connector({ label, reduce }: { label: string; reduce: boolean }) {
  return (
    <div className="my-4 flex flex-col items-center">
      <p className="mb-1 font-sans text-[10px] uppercase tracking-[0.2em] text-stone">{label}</p>
      <p className="mb-1 font-sans text-base leading-none text-anthracite/70" aria-hidden>
        ↓
      </p>
      <div className="relative h-11 w-px bg-line">
        {!reduce ? (
          <motion.span
            className="absolute left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-accent"
            animate={{ y: [0, 28, 0], opacity: [0.25, 0.8, 0.25] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />
        ) : null}
      </div>
    </div>
  );
}

function ToggleNode({
  node,
  active,
  onToggle,
  tone = "default",
  stepLabel,
  delay = 0,
}: {
  node: ExpandableNode;
  active: boolean;
  onToggle: () => void;
  tone?: "default" | "engine" | "profile";
  stepLabel?: string;
  delay?: number;
}) {
  const toneClass =
    tone === "engine"
      ? "bg-bone/50 border-line"
      : tone === "profile"
        ? "bg-ivory border-accent/20"
        : "bg-ivory/60 border-line";

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.48, delay, ease: easeEditorial }}
      className={`rounded-2xl border p-4 md:p-5 ${toneClass} ${active ? "ring-1 ring-accent/45" : ""}`}
    >
      {stepLabel ? (
        <span className="mb-3 inline-flex rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 font-sans text-[10px] tracking-[0.16em] uppercase text-anthracite">
          {stepLabel}
        </span>
      ) : null}
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg leading-tight text-anthracite">{node.title}</h3>
          <p className="mt-1 font-sans text-xs tracking-[0.08em] uppercase text-stone">{node.subtitle}</p>
        </div>
        <button
          type="button"
          onClick={onToggle}
          className="shrink-0 rounded-full border border-line bg-ivory px-2.5 py-1 font-sans text-xs text-anthracite hover:border-anthracite/25"
          aria-expanded={active}
          aria-label={active ? `Collapse ${node.title}` : `Expand ${node.title}`}
        >
          {active ? "x" : "+"}
        </button>
      </div>

      {tone === "engine" ? (
        <span className="mt-3 inline-flex rounded-sm border border-accent/40 px-2 py-0.5 font-sans text-[9px] uppercase tracking-[0.18em] text-anthracite">
          AI
        </span>
      ) : null}

      <p className="mt-3 font-sans text-sm text-stone">{node.summary}</p>
      <ExpandPanel show={active} text={node.details} />
    </motion.article>
  );
}

export function ProposalFlowMap() {
  const reduce = useReducedMotion() ?? false;
  const [expanded, setExpanded] = useState<string | null>(null);

  const outputCards = useMemo(
    () => [
      {
        title: "Triggered Gesture",
        body: "High-fit actions drafted in staff voice and sent by the relationship owner.",
      },
      {
        title: "Feedback Loop",
        body: "Accept, decline, delay, and response warmth write back into the profile.",
      },
      {
        title: "Metric Delta",
        body: "Acquisition quality, repeat probability, touch efficiency, and upsell precision.",
      },
    ],
    [],
  );

  return (
    <figure className="w-full max-w-4xl rounded-2xl border border-line bg-gradient-to-b from-ivory/85 to-bone/70 p-4 md:p-6">
      <figcaption className="mb-4 font-sans text-xs uppercase tracking-[0.14em] text-stone">System flow</figcaption>
      <p className="mb-5 font-sans text-xs tracking-[0.1em] uppercase text-stone">Flow direction: top to bottom</p>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: easeEditorial }}
        className="rounded-2xl border border-line bg-ivory/55 p-4 md:p-5"
      >
        <span className="mb-3 inline-flex rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 font-sans text-[10px] tracking-[0.16em] uppercase text-anthracite">
          Step 01 · Inputs
        </span>
        <div className="grid gap-3 md:grid-cols-2">
          {inputs.map((node, idx) => (
            <ToggleNode
              key={node.id}
              node={node}
              active={expanded === node.id}
              onToggle={() => setExpanded((prev) => (prev === node.id ? null : node.id))}
              delay={sequence(0.04, idx)}
            />
          ))}
        </div>
      </motion.div>

      <Connector label="NLP pipeline" reduce={reduce} />

      <ToggleNode
        node={engineOne}
        tone="engine"
        stepLabel="Step 02 · Profile Builder"
        active={expanded === engineOne.id}
        onToggle={() => setExpanded((prev) => (prev === engineOne.id ? null : engineOne.id))}
      />

      <Connector label="Taste graph" reduce={reduce} />

      <ToggleNode
        node={profileNode}
        tone="profile"
        stepLabel="Step 03 · Living Profile"
        active={expanded === profileNode.id}
        onToggle={() => setExpanded((prev) => (prev === profileNode.id ? null : profileNode.id))}
      />

      <Connector label="Scored candidates" reduce={reduce} />

      <div className="rounded-2xl border border-line bg-bone/50 p-4 md:p-5">
        <ToggleNode
          node={engineTwo}
          tone="engine"
          stepLabel="Step 04 · Trigger Engine"
          active={expanded === engineTwo.id}
          onToggle={() => setExpanded((prev) => (prev === engineTwo.id ? null : engineTwo.id))}
        />
        <div className="mt-4 flex flex-wrap gap-2">
          <span className="rounded-sm border border-line bg-ivory px-2 py-1 font-sans text-xs text-stone">ROI</span>
          <span className="rounded-sm border border-line bg-ivory px-2 py-1 font-sans text-xs text-stone">Action Cost</span>
          <span className="rounded-sm border border-line bg-ivory px-2 py-1 font-sans text-xs text-stone">Felt Value</span>
        </div>
        <p className="mt-3 font-sans text-xs uppercase tracking-[0.11em] text-stone">
          Gates: Cadence · Sensitivity · Architectural Fit · Staff Voice
        </p>
      </div>

      <Connector label="Outcomes" reduce={reduce} />

      <span className="mb-2 inline-flex rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 font-sans text-[10px] tracking-[0.16em] uppercase text-anthracite">
        Step 05 · Outputs
      </span>
      <div className="grid gap-3 md:grid-cols-3">
        {outputCards.map((card, idx) => (
          <motion.article
            key={card.title}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.45, delay: sequence(0.05, idx), ease: easeEditorial }}
            className="rounded-2xl border border-line bg-ivory/55 p-4"
          >
            <p className="font-display text-lg text-anthracite">{card.title}</p>
            <p className="mt-2 font-sans text-sm leading-relaxed text-stone">{card.body}</p>
          </motion.article>
        ))}
      </div>
    </figure>
  );
}

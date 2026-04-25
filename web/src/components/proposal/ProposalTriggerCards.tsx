"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

type TriggerCard = {
  id: string;
  title: string;
  signal: string;
  judgment: string;
  gesture: string;
  outcome: string;
  math: {
    baseValue: string;
    lift: string;
    confidence: string;
    cost: string;
    expectedValue: string;
    formula: string;
    note: string;
  };
};

const cards: TriggerCard[] = [
  {
    id: "taste-memory",
    title: "The taste that follows them home",
    signal:
      "During a Provence stay, the chef notes that the guest kept returning to a specific apricot tart because it reminded them of summers with their grandmother.",
    judgment:
      "Low cost, very high emotional fit, and perfect timing three months after checkout when the stay is starting to fade.",
    gesture:
      "The relationship owner sends a small box from the same local producer with a handwritten line: 'A little echo of the terrace in Gordes.'",
    outcome:
      "The guest is not being sold another villa; they are being brought back into a memory. Reply probability and repeat-stay warmth rise sharply.",
    math: {
      baseValue: "EUR 18k",
      lift: "+3.8pp",
      confidence: "72%",
      cost: "EUR 95",
      expectedValue: "EUR 397",
      formula: "(18,000 x 3.8% x 72%) - 95",
      note: "Small gesture, high emotional precision. The engine approves because cost is tiny relative to the relationship value protected.",
    },
  },
  {
    id: "almost-booked",
    title: "The trip they almost booked",
    signal:
      "A family spends 18 minutes comparing Tuscany and Mallorca, saves three Tuscany homes, then books Mallorca after the children request the sea.",
    judgment:
      "High future intent, no immediate sales pressure, and a clear reason to reopen Tuscany before the next school holiday window.",
    gesture:
      "Six weeks later, the advisor sends a private three-home Tuscany edit with child-friendly pools, a cooking teacher, and one dinner table already matched to their style.",
    outcome:
      "The follow-up feels like unfinished curation, not retargeting. Le Collectionist captures the next planning cycle before competitors enter.",
    math: {
      baseValue: "EUR 42k",
      lift: "+9.5pp",
      confidence: "68%",
      cost: "EUR 420",
      expectedValue: "EUR 2.3k",
      formula: "(42,000 x 9.5% x 68%) - 420",
      note: "This passes because the guest already showed destination intent. The action is not a campaign; it is a timed reopening of an unfinished choice.",
    },
  },
  {
    id: "companion-shift",
    title: "A guest group quietly changes",
    signal:
      "The profile shows three previous group trips, but recent searches are for two-bedroom homes, quieter locations, and restaurants with private tables.",
    judgment:
      "Likely companion-mode shift. High risk of misfiring if Le Collectionist keeps suggesting big-house, social-energy experiences.",
    gesture:
      "The next proposal opens with intimacy instead of spectacle: a discreet coastal house, slower arrival plan, private chef on only one night, and no group-style upsells.",
    outcome:
      "The guest feels their life has been understood without explaining it. Conversion quality improves and expensive irrelevant add-ons disappear.",
    math: {
      baseValue: "EUR 36k",
      lift: "+6.8pp",
      confidence: "64%",
      cost: "EUR 180",
      expectedValue: "EUR 2.6k",
      formula: "(36,000 x 6.8% x 64%) + 1,200 avoided misfire - 180",
      note: "The strongest value is not only upside; it avoids costly, tone-deaf recommendations that make a luxury relationship feel generic.",
    },
  },
];

export function ProposalTriggerCards() {
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {cards.map((card, idx) => (
        <Reveal key={card.title} delay={idx * 0.06}>
          <article className="h-full rounded-2xl border border-line/75 bg-gradient-to-b from-ivory to-bone/60 p-5 shadow-[0_8px_30px_-24px_rgba(14,15,17,0.55)] md:p-6">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-lg text-anthracite">{card.title}</p>
              <span className="rounded-full border border-accent/35 bg-accent/10 px-2.5 py-1 font-sans text-[10px] tracking-[0.16em] uppercase text-anthracite">
                Trigger
              </span>
            </div>
            <ul className="mt-5 space-y-3 list-none pl-0 curina-prose-tight text-sm">
              <li className="rounded-r-lg border-l-2 border-line bg-ivory/45 py-2 pl-3 pr-2">
                <span className="text-anthracite font-medium">Signal.</span> {card.signal}
              </li>
              <li className="rounded-r-lg border-l-2 border-line bg-ivory/45 py-2 pl-3 pr-2">
                <span className="text-anthracite font-medium">Engine judgment.</span> {card.judgment}
              </li>
              <li className="rounded-r-lg border-l-2 border-accent/35 bg-accent/5 py-2 pl-3 pr-2">
                <span className="text-anthracite font-medium">Gesture.</span> {card.gesture}
              </li>
              <li className="rounded-r-lg border-l-2 border-line bg-ivory/45 py-2 pl-3 pr-2">
                <span className="text-anthracite font-medium">Expected outcome.</span> {card.outcome}
              </li>
            </ul>
            <div className="mt-5 border-t border-line/70 pt-4">
              <button
                type="button"
                onClick={() => setOpenCards((prev) => ({ ...prev, [card.id]: !prev[card.id] }))}
                className="flex w-full items-center justify-between rounded-full border border-accent/35 bg-ivory/70 px-3 py-2 text-left font-sans text-[10px] uppercase tracking-[0.16em] text-anthracite transition hover:border-accent/70"
                aria-expanded={openCards[card.id] ?? false}
              >
                <span>Engine math</span>
                <span aria-hidden>{openCards[card.id] ? "Hide" : "Show"}</span>
              </button>
              {openCards[card.id] ? (
                <div className="mt-4 rounded-xl border border-line/70 bg-ivory/55 p-4">
                  <div className="grid grid-cols-2 gap-3 font-sans text-xs">
                    <div>
                      <p className="uppercase tracking-[0.14em] text-stone">Value at stake</p>
                      <p className="mt-1 font-display text-xl text-anthracite">{card.math.baseValue}</p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.14em] text-stone">Modeled lift</p>
                      <p className="mt-1 font-display text-xl text-anthracite">{card.math.lift}</p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.14em] text-stone">Confidence</p>
                      <p className="mt-1 font-display text-xl text-anthracite">{card.math.confidence}</p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.14em] text-stone">Action cost</p>
                      <p className="mt-1 font-display text-xl text-anthracite">{card.math.cost}</p>
                    </div>
                  </div>
                  <div className="mt-4 rounded-lg border border-accent/25 bg-accent/5 p-3">
                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">
                      Expected value created
                    </p>
                    <p className="mt-1 font-display text-2xl text-anthracite">{card.math.expectedValue}</p>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-stone">{card.math.formula}</p>
                  </div>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-stone">{card.math.note}</p>
                </div>
              ) : null}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

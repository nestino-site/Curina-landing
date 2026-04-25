"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

type TriggerCard = {
  id: string;
  title: string;
  status: "approved" | "rejected";
  statusLabel: string;
  linkedRecords: string[];
  candidate: string;
  decision: string;
  reason: string;
  actionLabel: string;
  action: string;
  outcome: string;
  math: {
    valueAtStake: string;
    probabilityDelta: string;
    confidence: string;
    cost: string;
    expectedValue: string;
    formula: string;
    explanation: string;
  };
};

const cards: TriggerCard[] = [
  {
    id: "anniversary-comporta",
    title: "The anniversary that points to Comporta",
    status: "approved",
    statusLabel: "Approved trigger",
    linkedRecords: [
      "Stay pattern: two anniversary trips, both planned 9-11 months ahead.",
      "Chef note: they openly asked for the same low-intervention seafood dinner twice.",
      "Advisor conversation: they mentioned wanting a quieter coastal rhythm after Provence.",
      "Relationship cadence: no recent outbound touch, with warm replies to advisor-led notes.",
    ],
    candidate:
      "Send a private Comporta edit before the public school-holiday rush, framed around a slow anniversary week rather than a destination campaign.",
    decision:
      "Approved because four independent records agree: timing, occasion, taste, and low cadence pressure all point in the same direction.",
    reason:
      "The engine is not guessing from one hidden signal. It is linking repeat occasion behavior, staff memory, guest-stated preference, and permission to contact.",
    actionLabel: "Triggered action",
    action:
      "Advisor sends three homes, one chef direction, and a short note: 'This felt closer to the rhythm you liked in Provence, but with more privacy.'",
    outcome:
      "The guest receives continuity instead of retargeting. The likely reply is a planning conversation, not a defensive 'we are only browsing.'",
    math: {
      valueAtStake: "EUR 11k platform revenue",
      probabilityDelta: "+8.5pp repeat-stay lift",
      confidence: "74% confidence",
      cost: "EUR 240 advisor time",
      expectedValue: "+EUR 452",
      formula: "(EUR 11,000 x 8.5% x 74%) - EUR 240 = EUR 452",
      explanation:
        "Value at stake uses estimated platform revenue, not villa booking GMV. The lift is the incremental chance this specific guest books again inside the next planning window.",
    },
  },
  {
    id: "friend-introduction",
    title: "A referral that should feel like a gift",
    status: "approved",
    statusLabel: "Approved trigger",
    linkedRecords: [
      "Shared stay context: the guest has travelled twice with the same Milan family.",
      "Concierge note: both families openly preferred private chef dinners to nightlife.",
      "Guest-mentioned context: a milestone birthday is coming up for the Milan family.",
      "Relationship history: the guest has welcomed two previous low-pressure gestures.",
    ],
    candidate:
      "Invite the existing guest to gift a private chef evening to the Milan family before their birthday trip planning starts.",
    decision:
      "Approved because the social context is strong and the introduced family appears luxury-aligned from what the guest shared; the ask is generous, not transactional.",
    reason:
      "The engine checks guest warmth, recipient fit, gift permission, and experience fit together. If any one of those is weak, the referral ask is suppressed.",
    actionLabel: "Triggered action",
    action:
      "Relationship owner sends the existing guest a polished gift note they can forward, with no discount language and no visible referral mechanics.",
    outcome:
      "The friend enters through trust, while the existing guest feels useful rather than harvested for leads.",
    math: {
      valueAtStake: "EUR 11.8k referred LTV",
      probabilityDelta: "18% intro-to-stay chance",
      confidence: "63% confidence",
      cost: "EUR 180 chef credit",
      expectedValue: "+EUR 1.16k",
      formula: "(EUR 11,800 x 18% x 63%) - EUR 180 = EUR 1,158",
      explanation:
        "This is recipient-side expected value only. Any loyalty lift from the existing guest is deliberately excluded here so the decision does not pass on double-counted upside.",
    },
  },
  {
    id: "birthday-night-sky",
    title: "The birthday surprise hidden in the night sky",
    status: "approved",
    statusLabel: "Approved trigger",
    linkedRecords: [
      "Arrival note: the parents asked the driver whether the villa terrace would be good for stargazing.",
      "Advisor preference: the parents asked for a quiet villa with open skies and outdoor terraces.",
      "Past experience: the family skipped the kids club but praised a private naturalist walk.",
      "Stay planning note: the parents had already shared that a birthday falls during the trip.",
    ],
    candidate:
      "Create a private astronomy evening at the villa, with the terrace lights lowered after dinner and a local astronomer arriving quietly with a telescope.",
    decision:
      "Approved because the surprise is specific, private, and family-centered; it uses a preference the family shared naturally, without turning it into a staged resort activity.",
    reason:
      "The engine links staff memory, advisor-led planning, prior activity response, and an upcoming life moment. That combination makes the gesture feel personal without feeling watched.",
    actionLabel: "Triggered action",
    action:
      "After dessert, the advisor has a hand-bound star map waiting on the terrace, dated to the birthday week and signed by the villa team.",
    outcome:
      "The family experiences Le Collectionist as a house that listened before they arrived. The moment becomes a story they retell.",
    math: {
      valueAtStake: "EUR 10.6k platform revenue",
      probabilityDelta: "+9.0pp repeat-family lift",
      confidence: "71% confidence",
      cost: "EUR 520 astronomer and setup",
      expectedValue: "+EUR 157",
      formula: "(EUR 10,600 x 9.0% x 71%) - EUR 520 = EUR 157",
      explanation:
        "The cost is higher than a normal touch, so approval depends on emotional specificity. The model passes it because the signal stack is unusually coherent.",
    },
  },
  {
    id: "wine-that-returns",
    title: "The bottle they thought was gone returns",
    status: "approved",
    statusLabel: "Approved trigger",
    linkedRecords: [
      "Sommelier note: the couple asked twice about a small-production Bandol served on their first Le Collectionist night.",
      "Advisor note: the couple later explained they had to postpone their anniversary return.",
      "Guest reply: they said they hoped to return when the timing felt easier.",
      "Inventory relation: the same producer has four bottles available through a local partner near their next villa.",
    ],
    candidate:
      "Place the same wine in the villa before arrival, but only after the advisor confirms the anniversary context is welcome rather than sensitive.",
    decision:
      "Approved with human sign-off because the gesture is emotionally powerful and slightly sensitive; the model proposes it only from guest-shared context, and the advisor validates tone first.",
    reason:
      "This is not a generic welcome bottle. It connects a remembered first night, a guest-explained postponement, and rare local availability.",
    actionLabel: "Triggered action",
    action:
      "The bottle waits at dinner with a restrained note: 'A small welcome back, only if tonight feels right.'",
    outcome:
      "The guest is surprised by continuity across years, not by luxury spend. The brand feels intimate without being invasive.",
    math: {
      valueAtStake: "EUR 13.2k platform revenue",
      probabilityDelta: "+7.5pp relationship-depth lift",
      confidence: "66% confidence",
      cost: "EUR 310 bottle and sourcing",
      expectedValue: "+EUR 343",
      formula: "(EUR 13,200 x 7.5% x 66%) - EUR 310 = EUR 343",
      explanation:
        "The sensitivity gate reduces confidence, but the expected value remains positive because the action is rare, remembered, and advisor-approved.",
    },
  },
  {
    id: "ski-misfire",
    title: "The obvious ski invitation is blocked",
    status: "rejected",
    statusLabel: "Rejected trigger",
    linkedRecords: [
      "Past stay: Courchevel generated high spend but a late injury disrupted the trip.",
      "Advisor note: the guest asked to avoid physically intense itineraries for now.",
      "Recent brief: the guest asked for seaside villas and wellness-led options.",
      "Cadence governor: two advisor touches already sent this quarter.",
    ],
    candidate:
      "Send early access to a new Courchevel chalet because last year's booking value was high.",
    decision:
      "Rejected because revenue history conflicts with newer guest-stated preferences and cadence records.",
    reason:
      "A simple CRM rule would chase the last expensive stay. Curina blocks it because the latest relationship evidence says the timing and context are wrong.",
    actionLabel: "Suppressed action",
    action:
      "No ski message is sent. The advisor holds mountain messaging for now, and the next touch must start from recovery or rest, not prestige inventory.",
    outcome:
      "The brand avoids a tone-deaf touch that could make the guest feel remembered for spend but not understood.",
    math: {
      valueAtStake: "EUR 12.5k platform revenue",
      probabilityDelta: "-3.0pp relationship-risk hit",
      confidence: "68% confidence",
      cost: "EUR 90 advisor time",
      expectedValue: "-EUR 345",
      formula: "(EUR 12,500 x -3.0% x 68%) - EUR 90 = -EUR 345",
      explanation:
        "Negative expected value means the proposed touch is likely to reduce future booking probability. The correct decision is restraint.",
    },
  },
  {
    id: "decision-maker-shift",
    title: "The planning lead has shifted",
    status: "approved",
    statusLabel: "Approved trigger",
    linkedRecords: [
      "Advisor correspondence: a different family member now replies first and asks practical questions.",
      "Party details: rooming and allergy needs now shape the shortlist more than prestige add-ons.",
      "Advisor notes: the paying guest remains involved, but another person is leading trip logistics.",
      "Proposal outcomes: two high-end add-ons were ignored when sent without the practical context first.",
    ],
    candidate:
      "Route the next shortlist through the active planning lead, with family logistics upfront and prestige details kept secondary.",
    decision:
      "Approved because the guest account has not lost intent; the planning flow has changed.",
    reason:
      "The trigger is not a new perk. It changes how the proposal is framed and who receives the practical details first, so a good offer lands with less friction.",
    actionLabel: "Triggered action",
    action:
      "Advisor opens with room layout, arrival friction, allergy-safe chef options, and only then mentions the rare-property angle.",
    outcome:
      "The proposal feels easier for the family to approve, so Le Collectionist protects conversion without cheapening the luxury frame.",
    math: {
      valueAtStake: "EUR 9.8k platform revenue",
      probabilityDelta: "+6.0pp proposal-to-book lift",
      confidence: "69% confidence",
      cost: "EUR 160 rework time",
      expectedValue: "+EUR 246",
      formula: "(EUR 9,800 x 6.0% x 69%) - EUR 160 = EUR 246",
      explanation:
        "The calculation prices the routing change only. It does not assume a bigger booking; it only values the incremental probability that the same proposal reaches the active planning lead.",
    },
  },
];

const statusStyles = {
  approved: {
    article: "border-accent/45",
    badge: "border-accent/45 bg-accent/10 text-anthracite",
    panel: "border-accent/25 bg-accent/5",
  },
  rejected: {
    article: "border-stone/35 bg-gradient-to-b from-ivory to-bone/80",
    badge: "border-stone/35 bg-bone/70 text-stone",
    panel: "border-stone/25 bg-bone/45",
  },
} satisfies Record<TriggerCard["status"], { article: string; badge: string; panel: string }>;

export function ProposalTriggerCards() {
  const [openCards, setOpenCards] = useState<Record<string, boolean>>({});

  return (
    <div className="-mx-4 flex snap-x gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:thin] md:-mx-6 md:gap-5 md:px-6 lg:-mx-8 lg:px-8">
      {cards.map((card, idx) => (
        <Reveal key={card.title} delay={idx * 0.06} className="min-w-[82vw] max-w-[28rem] snap-start sm:min-w-[24rem] lg:min-w-[26rem]">
          <article
            className={`h-full rounded-2xl border bg-gradient-to-b from-ivory to-bone/60 p-5 shadow-[0_8px_30px_-24px_rgba(14,15,17,0.55)] md:p-6 ${statusStyles[card.status].article}`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="font-display text-lg text-anthracite">{card.title}</p>
              <span
                className={`shrink-0 rounded-full border px-2.5 py-1 font-sans text-[10px] tracking-[0.16em] uppercase ${statusStyles[card.status].badge}`}
              >
                {card.statusLabel}
              </span>
            </div>
            <div className="mt-5 rounded-xl border border-line/70 bg-ivory/45 p-4">
              <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">Linked records</p>
              <ul className="mt-3 space-y-2 list-none pl-0 font-sans text-xs leading-relaxed text-stone">
                {card.linkedRecords.map((record) => (
                  <li key={record} className="border-l border-line pl-3">
                    {record}
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-4 space-y-3 font-sans text-sm leading-relaxed text-stone">
              <p>
                <span className="font-medium text-anthracite">Candidate.</span> {card.candidate}
              </p>
              <p className={`rounded-xl border p-3 ${statusStyles[card.status].panel}`}>
                <span className="font-medium text-anthracite">Decision.</span> {card.decision}
              </p>
              <p>
                <span className="font-medium text-anthracite">Why.</span> {card.reason}
              </p>
              <p>
                <span className="font-medium text-anthracite">{card.actionLabel}.</span> {card.action}
              </p>
              <p>
                <span className="font-medium text-anthracite">Expected outcome.</span> {card.outcome}
              </p>
            </div>
            <div className="mt-5 border-t border-line/70 pt-4">
              <button
                type="button"
                onClick={() => setOpenCards((prev) => ({ ...prev, [card.id]: !prev[card.id] }))}
                className="flex w-full items-center justify-between rounded-full border border-accent/35 bg-ivory/70 px-3 py-2 text-left font-sans text-[10px] uppercase tracking-[0.16em] text-anthracite transition hover:border-accent/70"
                aria-expanded={openCards[card.id] ?? false}
              >
                <span>Decision math</span>
                <span aria-hidden>{openCards[card.id] ? "Hide" : "Show"}</span>
              </button>
              {openCards[card.id] ? (
                <div className="mt-4 rounded-xl border border-line/70 bg-ivory/55 p-4">
                  <div className="grid grid-cols-2 gap-3 font-sans text-xs">
                    <div>
                      <p className="uppercase tracking-[0.14em] text-stone">Value at stake</p>
                      <p className="mt-1 font-display text-xl text-anthracite">{card.math.valueAtStake}</p>
                    </div>
                    <div>
                      <p className="uppercase tracking-[0.14em] text-stone">Probability delta</p>
                      <p className="mt-1 font-display text-xl text-anthracite">{card.math.probabilityDelta}</p>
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
                  <div className={`mt-4 rounded-lg border p-3 ${statusStyles[card.status].panel}`}>
                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">
                      Expected decision value
                    </p>
                    <p className="mt-1 font-display text-2xl text-anthracite">{card.math.expectedValue}</p>
                    <p className="mt-2 font-sans text-xs leading-relaxed text-stone">{card.math.formula}</p>
                  </div>
                  <p className="mt-3 font-sans text-xs leading-relaxed text-stone">{card.math.explanation}</p>
                </div>
              ) : null}
            </div>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

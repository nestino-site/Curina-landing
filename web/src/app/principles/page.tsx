import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Principles",
};

const principles = [
  {
    title: "Luxury preservation first",
    body: "No tiers, points, games, or promo cadence in the guest’s line of sight. No dashboards, no plastic cards. Staff stay the face of every touch.",
  },
  {
    title: "Invisibility by design",
    body: "If they can sketch your stack on a napkin, the luxury frame is already bent. A win feels like instinct from people they trust, not software they clocked.",
  },
  {
    title: "Staff augmentation, not replacement",
    body: "Signal moves through the villa manager, concierge, chef, driver. They lend the credibility. The engine borrows their voice and stays backstage.",
  },
  {
    title: "Data dignity",
    body: "Collect the minimum, keep identity with the operator, encrypt the taste graph, skip enrichment brokers, and hold a bar tighter than mass-market tools pretend to.",
  },
  {
    title: "Compounding over conversion",
    body: "Depth in the graph and the relationship beats a quarterly conversion chart. Most triggers we generate never ship, on purpose.",
  },
  {
    title: "Zero friction for signal contribution",
    body: "Anyone on the team can add a line or a voice note in seconds, no forms. If capture costs more than a sentence, the graph simply goes hungry.",
  },
];

export default function PrinciplesPage() {
  return (
    <article className="shell py-16 md:py-24">
      <Reveal>
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-tight text-anthracite max-w-3xl">
          Non-negotiables for partner counsel and client-facing leadership.
        </h1>
        <p className="mt-6 max-w-2xl font-sans text-stone text-[17px] leading-relaxed">
          These are rules for product, copy, data, and how we go to market. Not lines for a slide deck you file and forget.
        </p>
      </Reveal>

      <ul className="mt-20 grid gap-10 md:grid-cols-2 md:gap-x-12 md:gap-y-14">
        {principles.map((p) => (
          <li key={p.title} className="border-t border-line pt-8">
            <Reveal>
              <h2 className="font-display text-xl text-anthracite">{p.title}</h2>
              <p className="mt-4 font-sans text-stone text-[15px] leading-relaxed">{p.body}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </article>
  );
}

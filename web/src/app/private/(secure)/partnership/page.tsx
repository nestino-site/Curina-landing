import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Partnership",
  robots: { index: false, follow: false },
};

export default function PartnershipPrivatePage() {
  return (
    <article className="shell py-16 md:py-24 max-w-3xl">
      <h1 className="font-display text-[clamp(2rem,4vw,3rem)] text-anthracite">Partnership</h1>
      <p className="mt-6 font-sans text-stone text-[17px] leading-relaxed">
        Curina sits beside you as an intelligence partner, not a generic vendor. The first stretch is mostly shoulder to
        shoulder with concierges and villa managers until capture and delivery feel like part of the house.
      </p>

      <section className="mt-14 space-y-6 font-sans text-stone text-[17px] leading-relaxed">
        <h2 className="font-display text-xl text-anthracite">Ninety-day embed</h2>
        <p>
          Weeks one through six lean hard on signal capture (whisper tooling, behavioral ingestion, post-stay debriefs).
          Orchestration stays in shadow until the graph hits the density thresholds we agreed on together.
        </p>
        <p>
          Weeks seven through twelve widen triggers slowly, with a concierge in the loop on every high-intensity gesture.
          Cadence and luxury-frame audits run weekly with your client officer.
        </p>
      </section>

      <section className="mt-12 space-y-6 font-sans text-stone text-[17px] leading-relaxed">
        <h2 className="font-display text-xl text-anthracite">Commercial structure</h2>
        <p>
          Three stacked layers: a platform license scaled to active private client count; performance share on
          incremental bookings and ARPU uplift against a pre-deployment baseline; and a share of new-client LTV flowing
          through the gift economy and private graph.
        </p>
        <p>
          Exact splits and floors are negotiated per anchor geography and category. Exclusivity is offered by segment and
          region to avoid graph pollution between direct competitors.
        </p>
      </section>

      <section className="mt-12 space-y-6 font-sans text-stone text-[17px] leading-relaxed">
        <h2 className="font-display text-xl text-anthracite">Data custody</h2>
        <p>
          Client identity remains yours. The taste graph is jointly custodied with full export rights on your side.
          Models, orchestration logic, and cross-operator pattern libraries remain Curina IP. Individual-level data does
          not leave your envelope without explicit consent.
        </p>
      </section>
    </article>
  );
}

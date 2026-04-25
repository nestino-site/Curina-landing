import type { Metadata } from "next";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Philosophy",
};

export default function PhilosophyPage() {
  return (
    <article className="shell py-16 md:py-24">
      <Reveal>
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-stone">Manifesto</p>
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] mt-4 leading-tight text-anthracite max-w-3xl">
          The inter-stay window is the most neglected asset in luxury hospitality.
        </h1>
      </Reveal>

      <Reveal>
        <div className="mt-14 max-w-2xl space-y-6 font-sans text-stone leading-relaxed text-[17px]">
          <p>
            Operators who curate villas and experiences are usually brilliant on property. The harder part is the stretch
            between stays, when taste drifts, memory fades, and other houses land in the inbox and still feel personal.
          </p>
          <p>
            Curina is built for that stretch. It is not a loyalty program, a CRM skin, or a referral scheme. Those shapes
            teach guests to read the relationship as a ledger. Luxury asks for something softer.
          </p>
        </div>
      </Reveal>

      <section className="mt-24 border-t border-line pt-16">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite">The neglected window</h2>
          <p className="mt-6 max-w-2xl font-sans text-stone leading-relaxed text-[17px]">
            Quiet months are not the same as “no demand.” More often they mean signal never made it in, or a note landed
            at the wrong weight. The craft is to break silence rarely, and only through faces they already know.
          </p>
        </Reveal>
      </section>

      <section className="mt-20">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite">Why loyalty programs contaminate luxury</h2>
          <p className="mt-6 max-w-2xl font-sans text-stone leading-relaxed text-[17px]">
            Tiers, points, and promo cadence make the machine visible. Once a guest can name the program, you are in
            distribution, not hospitality. Curina keeps the money and the wiring where the rest of your brand keeps its
            secrets.
          </p>
        </Reveal>
      </section>

      <section className="mt-20 pb-8">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite">What a telepathic brand actually does</h2>
          <p className="mt-6 max-w-2xl font-sans text-stone leading-relaxed text-[17px]">
            The villa manager, the chef, the driver stay the face of every gesture. Software can propose and draft; a
            person still presses send. When it lands, the guest says they were understood, not that they were in a funnel.
          </p>
        </Reveal>
      </section>
    </article>
  );
}

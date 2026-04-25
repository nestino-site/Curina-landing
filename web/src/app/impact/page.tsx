import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { EditorialImage } from "@/components/EditorialImage";
import { SilencePunctuation } from "@/components/editorial/SilencePunctuation";
import { ArcNumber } from "@/components/editorial/ArcNumber";
import { BeforeAfter } from "@/components/editorial/BeforeAfter";

export const metadata: Metadata = {
  title: "Impact",
};

export default function ImpactPage() {
  return (
    <article className="shell py-16 md:py-24">
      <Reveal>
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-stone">Economics and operations</p>
        <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight text-anthracite max-w-4xl">
          What changes when silence is held with taste instead of campaign pressure.
        </h1>
      </Reveal>
      <Reveal>
        <p className="mt-6 curina-measure curina-prose-tight text-base md:text-lg">
          The figures below are directional ranges from comparable ultra-premium mixes. They are not a promise for any
          single operator. Partner models and sensitivity tables are covered in a private viewing.
        </p>
      </Reveal>

      <div className="mt-12 max-w-3xl">
        <Reveal>
          <EditorialImage
            src="/editorial/curina-abstract-linen.png"
            alt="Abstract linen folds in soft light"
            caption="Clear enough for the CFO and the chief client officer. Quiet enough that it never looks like a performance marketing dashboard."
            aspectClass="aspect-[21/9] max-h-[340px]"
          />
        </Reveal>
      </div>

      <section className="mt-16 max-w-3xl">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite">Acquisition</h2>
          <div className="mt-5 space-y-4 curina-prose-tight">
            <p>
              Buying UHNW attention through performance media is costly, and it often misses how these clients actually
              choose. Curina nudges marginal acquisition toward paths that already carry trust: hosted gifting, private
              graph growth, introductions that never read as referral programs.
            </p>
            <p className="text-sm">
              The economic shape is a slope change on marginal guest cost at the top of the house, not a one-time coupon.
            </p>
          </div>
        </Reveal>
      </section>

      <div className="mt-14 py-12 border-y border-line">
        <Reveal>
          <h2 className="font-sans text-xs tracking-[0.2em] uppercase text-stone mb-6">Inter-stay punctuation</h2>
          <SilencePunctuation showScale />
        </Reveal>
        <Reveal>
          <p className="mt-8 curina-measure curina-prose-tight text-sm">
            Fewer impressions between stays. Fewer touches overall, each one sharper about memory, with enough quiet
            between them that care still reads as care.
          </p>
        </Reveal>
      </div>

      <section className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-10 items-start">
        <Reveal>
          <div>
            <h2 className="font-sans text-xs tracking-[0.2em] uppercase text-stone mb-3">Repeat within twenty-four months</h2>
            <ArcNumber
              value="~65%"
              caption="Directional repeat once orchestration and capture have time to settle, against pre-deployment baselines. Seasonality and macro shocks still matter; we stress-test the models in private."
            />
          </div>
        </Reveal>
        <Reveal>
          <div>
            <h2 className="font-sans text-xs tracking-[0.2em] uppercase text-stone mb-4">Acquisition cost trajectory</h2>
            <BeforeAfter showAxis />
            <p className="mt-5 max-w-md curina-prose-tight text-sm">
              Illustrative curve only: introductions that ride trust change marginal cost next to cold paid acquisition,
              at the same quality bar.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mt-16 max-w-3xl">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite">On-property ARPU</h2>
          <p className="mt-5 curina-prose-tight">
            Adjacent services (yacht days, cellar work, wellness) stay inside planning conversation with the villa
            manager, with attach ceilings so margin does not chew up the frame. In comparable cohorts, directional uplift
            has landed in the mid-teens to mid-twenties percent of ARPU per stay, but mix swings that band a lot.
          </p>
        </Reveal>
      </section>

      <section className="mt-16 grid gap-10 lg:grid-cols-2 lg:gap-12 items-start border-t border-line pt-14">
        <Reveal>
          <div className="space-y-4 curina-prose-tight max-w-xl">
            <h2 className="font-display text-2xl text-anthracite">Operating metrics your team will feel</h2>
            <p className="text-sm">
              Fewer repetitive pre-arrival threads, sharper first-night readiness, fewer misfired surprises, concierge
              queues with fewer generic prompts. Drafts land pre-shaped to what you already know about the guest.
            </p>
            <ul className="space-y-2.5 list-none border-l border-line pl-4 text-sm">
              <li>
                <span className="text-anthracite font-medium">Signal density.</span> Valid fragments per stay week, by
                role and confidence.
              </li>
              <li>
                <span className="text-anthracite font-medium">Trigger acceptance.</span> Share of high-intensity drafts
                approved and sent; outcomes after send.
              </li>
              <li>
                <span className="text-anthracite font-medium">Negative learning.</span> Speed at which declined or
                ignored gestures deprecate similar candidates.
              </li>
              <li>
                <span className="text-anthracite font-medium">Silence compliance.</span> Cadence ceilings by segment.
              </li>
            </ul>
          </div>
        </Reveal>
        <Reveal>
          <EditorialImage
            src="/editorial/curina-taste-graph-abstract.png"
            alt="Abstract network suggesting relationships between taste signals"
            caption="On the operator side: calmer operations and a tighter graph, not louder marketing."
            aspectClass="aspect-[4/5] max-h-[560px]"
          />
        </Reveal>
      </section>

      <section className="mt-16 max-w-3xl border-t border-line pt-14">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite">Private graph and gift economy</h2>
          <p className="mt-5 curina-prose-tight">
            When gifting still reads as hospitality, recipients show up without their guard up. In mature cohorts, the
            share of new high-trust guests that arrives through these mechanics has hovered in the mid-twenties, with a
            lot of spread operator to operator.
          </p>
          <p className="mt-6 font-display text-4xl text-anthracite [font-variant-numeric:oldstyle-nums]">~25%</p>
          <p className="mt-2 curina-prose-tight text-sm">
            Illustrative referral-of-trust rate where the recipient is never sold a program.
          </p>
        </Reveal>
      </section>

      <p className="mt-16 pt-10 border-t border-line font-sans text-sm text-stone max-w-2xl">
        For full economic modeling, cohort definitions, and partner benchmarks, request a{" "}
        <Link href="/viewing" className="text-anthracite underline underline-offset-4 decoration-line hover:decoration-accent">
          private viewing
        </Link>
        . Back to the{" "}
        <Link href="/#impact" className="text-anthracite underline underline-offset-4 decoration-line">
          home outcomes overview
        </Link>
        .
      </p>
    </article>
  );
}

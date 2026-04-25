import type { Metadata } from "next";
import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { EditorialImage } from "@/components/EditorialImage";
import { FlowRibbon } from "@/components/editorial/FlowRibbon";
import { DensityOverTime } from "@/components/editorial/DensityOverTime";

export const metadata: Metadata = {
  title: "The System",
};

export default function SystemPage() {
  return (
    <article className="shell py-16 md:py-24">
      <Reveal>
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-stone">Architecture</p>
        <h1 className="font-display text-[clamp(2rem,4vw,3.25rem)] leading-tight text-anthracite max-w-4xl">
          The Curina engine, from quiet scraps in the field to memory delivered by a person.
        </h1>
      </Reveal>
      <Reveal>
        <p className="mt-6 curina-measure curina-prose-tight text-base md:text-lg">
          One engine per operator envelope, always on for each client you care about. No campaign tab, no guest-facing
          dashboard. Just a closed loop of capture, modeling, orchestration, delivery, and refinement, with luxury rules
          baked into code instead of slideware.
        </p>
      </Reveal>

      <div className="mt-14 py-10 border-y border-line">
        <Reveal>
          <FlowRibbon annotated />
        </Reveal>
        <Reveal>
          <p className="mt-8 curina-measure curina-prose-tight text-sm">
            Every output feeds back in. A declined gesture is signal. A slow reply hints at channel taste. A return visit
            after a certain kind of touch can read as lift without putting the guest through funnel theater.
          </p>
        </Reveal>
      </div>

      <div className="mt-16 grid gap-12 lg:grid-cols-2 lg:gap-16 items-start">
        <Reveal>
          <div className="max-w-xl space-y-5">
            <h2 className="font-display text-2xl text-anthracite">Signal capture</h2>
            <p className="curina-prose-tight">
              The richest signal is messy: a voice note after service, a midnight WhatsApp, a shortlist that never
              booked, who in the party picks the wine. Capture stays one tap or one sentence. Models turn that into
              entities, constraints, tone, horizon, confidence, companions. Heavy forms choke the pipe and the graph goes
              thin.
            </p>
            <p className="curina-prose-tight text-sm">
              Digital surfaces add dwell time, filter deltas, abandoned searches. A hard no is weighted like a strong yes.
            </p>
          </div>
        </Reveal>
        <Reveal>
          <EditorialImage
            src="/editorial/curina-abstract-linen.png"
            alt="Abstract linen folds in soft light"
            caption="Capture should feel like good housekeeping: always there, never theatrical."
          />
        </Reveal>
      </div>

      <section className="mt-20 max-w-3xl">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite">Where AI sits</h2>
          <p className="mt-5 curina-prose-tight">
            Models are not a guest-facing persona. They fold evidence into the graph, rank triggers, draft in the villa
            manager’s idiom, then fold what happened back into cadence and negative learning.
          </p>
        </Reveal>
        <Reveal>
          <ul className="mt-6 space-y-3 curina-prose-tight list-none border-l border-line pl-5 text-sm">
            <li>
              <span className="text-anthracite font-medium">Extraction.</span> Who, what class, what never ships without
              human verification (life events, health, political risk).
            </li>
            <li>
              <span className="text-anthracite font-medium">Embedding & graph writes.</span> Taste vectors, companion
              edges, half-lives on stale preferences.
            </li>
            <li>
              <span className="text-anthracite font-medium">Trigger scoring.</span> Fit, felt value, marginal cost,
              feasibility, risk to the luxury frame.
            </li>
            <li>
              <span className="text-anthracite font-medium">Voice adaptation.</span> Drafts match correspondence history
              so the guest gets a person, not a template.
            </li>
          </ul>
        </Reveal>
      </section>

      <section className="mt-20 grid gap-10 lg:grid-cols-2 lg:gap-14 items-start">
        <Reveal>
          <EditorialImage
            src="/editorial/curina-taste-graph-abstract.png"
            alt="Abstract network suggesting relationships between taste signals"
            caption="The same guest on a partner trip is not the same profile as the same guest on a multigenerational week. The graph keeps both."
          />
        </Reveal>
        <Reveal>
          <div className="space-y-4 max-w-xl">
            <h2 className="font-display text-2xl text-anthracite">Taste graph mechanics</h2>
            <p className="curina-prose-tight">
              It is not only where they go. It is what they refused, who traveled with them, how silence sits between
              touches, how thin the house runs when they like quiet, and when recent behavior stops matching the old file.
            </p>
            <p className="curina-prose-tight text-sm">
              When the picture splits, the next move is a human conversation to recalibrate, not another automated nudge.
            </p>
          </div>
        </Reveal>
      </section>

      <section className="mt-20 max-w-3xl">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite">Trigger gates</h2>
          <p className="mt-5 curina-prose-tight text-sm">
            Restraint is engineered. Candidates compete on cadence budget, architectural fit so far, sensitivity on
            inferred life-phase, and channel respect.
          </p>
        </Reveal>
        <Reveal>
          <ul className="mt-6 grid sm:grid-cols-2 gap-4 font-sans text-sm text-stone leading-relaxed">
            <li className="border border-line bg-ivory/60 p-4">
              <span className="text-anthracite font-medium block mb-1">Cadence governor</span>
              Hard ceilings per quarter. Silence is strategic, not a vacuum to fill.
            </li>
            <li className="border border-line bg-ivory/60 p-4">
              <span className="text-anthracite font-medium block mb-1">Sensitivity gate</span>
              Life-phase inferences need explicit human confirmation before outbound action.
            </li>
            <li className="border border-line bg-ivory/60 p-4">
              <span className="text-anthracite font-medium block mb-1">Architectural fit</span>
              Triggers continue the private narrative. No jarring commercial frames.
            </li>
            <li className="border border-line bg-ivory/60 p-4">
              <span className="text-anthracite font-medium block mb-1">Human send</span>
              High-intensity gestures reviewed by the relationship owner before delivery.
            </li>
          </ul>
        </Reveal>
      </section>

      <section className="mt-20">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite max-w-3xl">Concrete examples</h2>
          <p className="mt-3 curina-measure curina-prose-tight text-sm">
            Recurring shapes we bake in, not one-off stories dressed up as product marketing.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:gap-12 items-start">
          <Reveal>
            <EditorialImage
              src="/editorial/tropical-fruits-chef-kitchen.png"
              alt="Tropical kitchen still life: light, fruit, and the mood of a remembered taste."
              caption="A detail at breakfast, half a sentence, then a long quiet. Later, a small arrival that carries the same feeling, in hand, without anyone performing care."
              aspectClass="aspect-[4/3]"
            />
          </Reveal>
          <Reveal>
            <div className="space-y-8 curina-prose-tight">
              <div className="border-l-2 border-accent/40 pl-5">
                <p className="text-anthracite font-medium font-display text-lg">Sensory residue</p>
                <p className="mt-2 text-sm">
                  She had not meant to tell a story, only that the fruit on her plate tasted like a kitchen from before
                  everything got careful and loud. The room laughed and turned. The sentence dissolved into morning light.
                </p>
                <p className="mt-2 text-sm">
                  Seasons later, what finds her is almost embarrassingly small: the same kind of sweetness, wrapped as if
                  by hand, with a line that does not explain itself. She is not being rewarded. She is not being nudged.
                  She is met where a feeling once passed through her, and held there gently, without asking to be named.
                </p>
              </div>
              <div className="border-l-2 border-line pl-5">
                <p className="text-anthracite font-medium">Destination indecision</p>
                <p className="mt-2 text-sm">
                  Search shows hesitation between two geographies; the guest books elsewhere. On the last night of a good
                  stay, the concierge names the road not taken as continuity, not as inventory pressure.
                </p>
              </div>
              <div className="border-l-2 border-line pl-5">
                <p className="text-anthracite font-medium">Companion mode</p>
                <p className="mt-2 text-sm">
                  After a loud multigenerational week, they return as a couple. Companion mode sorts who is in the room
                  before you default them to group tables and big pours. The trip loosens. The dining gets quieter.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="mt-20 py-10 border-y border-line">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite mb-6">Compounding graph density</h2>
          <DensityOverTime />
        </Reveal>
        <Reveal>
          <p className="mt-6 curina-measure curina-prose-tight text-sm">
            Density here means getting a small set of high-trust calls right each year, checked against what happened and
            what staff felt on the ground. Not stacking more pings because you can.
          </p>
        </Reveal>
      </div>

      <section className="mt-16 max-w-3xl pb-8">
        <Reveal>
          <h2 className="font-display text-2xl text-anthracite">Three product layers</h2>
          <ul className="mt-5 space-y-4 curina-prose-tight list-none">
            <li>
              <span className="text-anthracite font-medium">Invisible membership.</span> Cultivation without a program
              skin. Belonging before benefits.
            </li>
            <li>
              <span className="text-anthracite font-medium">Intelligence engine.</span> Graph work, embeddings, a real
              rejection model, drift, and the orchestration rules that keep tone honest.
            </li>
            <li>
              <span className="text-anthracite font-medium">Private graph.</span> Gifting and hosting built on trust so
              growth can happen without referral-speak in the guest’s ear.
            </li>
          </ul>
        </Reveal>
        <Reveal>
          <p className="mt-10 font-sans text-sm text-stone">
            Back to the{" "}
            <Link href="/#system" className="text-anthracite underline underline-offset-4 decoration-line">
              home overview
            </Link>
            , read{" "}
            <Link href="/philosophy" className="text-anthracite underline underline-offset-4 decoration-line">
              Philosophy
            </Link>
            , or{" "}
            <Link href="/viewing" className="text-anthracite underline underline-offset-4 decoration-line">
              request a private viewing
            </Link>
            .
          </p>
        </Reveal>
      </section>
    </article>
  );
}

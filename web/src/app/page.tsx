import { HeroTexture } from "@/components/HeroTexture";
import { Reveal } from "@/components/Reveal";
import { EditorialImage } from "@/components/EditorialImage";
import { EditorialGrid, SectionShell } from "@/components/ui/SectionShell";
import { Kicker } from "@/components/ui/Kicker";
import { SectionNumber } from "@/components/ui/SectionNumber";
import { Button } from "@/components/ui/Button";
import { HomePhilosophyBridge } from "@/components/home/HomePhilosophyBridge";
import { HomeSystemPreview } from "@/components/home/HomeSystemPreview";
import { HomeImpactPreview } from "@/components/home/HomeImpactPreview";
import { HomeLuxuryStrip } from "@/components/home/HomeLuxuryStrip";
import { HomeCtaStrip } from "@/components/home/HomeCtaStrip";

export default function HomePage() {
  return (
    <div>
      <div className="border-b border-line">
        <HeroTexture />
        <div className="border-t border-line" id="start">
          <div className="shell py-12 lg:py-16 lg:pr-4 xl:pr-12">
            <EditorialGrid
              meta={
                <>
                  <Kicker>Curina</Kicker>
                  <SectionNumber value="00" />
                </>
              }
            >
              <Reveal>
                <h1 className="font-display text-[clamp(2rem,4.5vw,3.25rem)] leading-[1.12] tracking-tight text-anthracite max-w-xl">
                  An intelligence layer for the brands your clients already trust.
                </h1>
              </Reveal>
              <Reveal delay={0.06}>
                <p className="mt-6 font-sans text-lg md:text-xl text-stone max-w-lg leading-relaxed">
                  Curina sits under premium hospitality operators. Fragments from the field settle into a living taste
                  graph; rare gestures still leave from real people. The guest is not meant to feel a system in the room.
                </p>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="mt-10 flex flex-wrap gap-3">
                  <Button variant="secondary" href="/#philosophy">
                    Why the inter-stay window matters
                  </Button>
                  <Button variant="secondary" href="/#system">
                    How the engine works
                  </Button>
                  <Button variant="secondary" href="/#impact">
                    What moves economically
                  </Button>
                </div>
              </Reveal>
            </EditorialGrid>
          </div>
        </div>
      </div>

      <SectionShell
        sectionNumber="01"
        kicker={<Kicker>At a glance</Kicker>}
        meta="A quick map before the slow read."
      >
        <Reveal>
          <h2 className="font-display text-2xl md:text-3xl text-anthracite leading-tight max-w-2xl">
            What Curina is, and what it is not.
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-8">
          <Reveal>
            <div className="relative border-t border-line pt-6">
              <div className="absolute left-0 top-0 h-4 w-1 bg-accent -translate-y-full" aria-hidden />
              <p className="font-display text-sm num-oldstyle text-anthracite/40">01</p>
              <h3 className="font-display text-lg text-anthracite mt-2">What it is</h3>
              <ul className="mt-4 space-y-3 curina-prose-tight list-none pl-0">
                <li className="border-l border-line pl-4">Orchestration under your envelope. One engine per operator, always on for each client you care about.</li>
                <li className="border-l border-line pl-4">A taste graph that keeps companions, hard nos, drift, and silence on the same plane as preference.</li>
                <li className="border-l border-accent/25 pl-4">Models sort the mess. People still approve, send, and own the thread.</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.05}>
            <div className="relative border-t border-line pt-6">
              <p className="font-display text-sm num-oldstyle text-anthracite/40">02</p>
              <h3 className="font-display text-lg text-anthracite mt-2">What it is not</h3>
              <ul className="mt-4 space-y-3 curina-prose-tight list-none pl-0">
                <li className="border-l border-line pl-4">Not a loyalty program, referral widget, or guest-facing app.</li>
                <li className="border-l border-line pl-4">Not campaign calendars or “always-on” nurture at luxury cadence.</li>
                <li className="border-l border-line pl-4">Not a CRM row with dashboards the guest ever sees.</li>
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="relative border-t border-line pt-6">
              <p className="font-display text-sm num-oldstyle text-anthracite/40">03</p>
              <h3 className="font-display text-lg text-anthracite mt-2">Who sends</h3>
              <ul className="mt-4 space-y-3 curina-prose-tight list-none pl-0">
                <li className="border-l border-line pl-4">Private channels only. The voice is always someone the guest already trusts.</li>
                <li className="border-l border-line pl-4">High-intensity gestures drafted in the sender’s voice, then sent by a human.</li>
                <li className="border-l border-line pl-4">Luxury preservation enforced as software constraints, not slide decks.</li>
              </ul>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 md:mt-20 max-w-4xl">
          <Reveal>
            <EditorialImage
              src="/editorial/curina-hands-notecard.png"
              alt="Hands folding stationery, suggesting a human-written gesture"
              aspectClass="aspect-[21/9] max-h-[320px]"
            />
          </Reveal>
        </div>
      </SectionShell>

      <div className="shell pb-8 md:pb-12">
        <HomePhilosophyBridge />
        <HomeSystemPreview />
        <HomeImpactPreview />
        <HomeLuxuryStrip />
      </div>

      <HomeCtaStrip />
    </div>
  );
}

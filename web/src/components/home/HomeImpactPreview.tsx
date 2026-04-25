import { Reveal } from "@/components/Reveal";
import { SilencePunctuation } from "@/components/editorial/SilencePunctuation";
import { ArcNumber } from "@/components/editorial/ArcNumber";
import { BeforeAfter } from "@/components/editorial/BeforeAfter";
import { SectionShell } from "@/components/ui/SectionShell";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";

export function HomeImpactPreview() {
  return (
    <SectionShell
      id="impact"
      sectionNumber="04"
      kicker={<Kicker>Impact</Kicker>}
      meta="Directional economics, not performance theater."
    >
      <Reveal>
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] text-anthracite leading-tight">
          Unit economics move when you punctuate silence with discipline.
        </h2>
      </Reveal>
      <Reveal delay={0.06}>
        <div className="mt-8 space-y-4 curina-prose-tight max-w-xl">
          <p>
            Marginal acquisition tilts toward trust paths (hosted gifting, private graph expansion) instead of cold paid
            attention at the same quality bar.
          </p>
          <p>
            Between stays, silence is measured, touches are capped, and the point is to put memory back in the room, not
            to stack impressions.
          </p>
          <p>
            On property, adjacent services stay inside planning conversation with the villa manager, with attach ceilings
            so margin never trades off the luxury frame.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.1}>
        <div className="mt-12 border border-line bg-ivory/50 p-6 md:p-8">
          <div className="grid gap-12 sm:grid-cols-2 sm:gap-8 sm:divide-x sm:divide-line">
            <div className="sm:pr-8">
              <p className="kicker mb-3">Repeat (directional)</p>
              <ArcNumber
                value="~65%"
                caption="Illustrative repeat within twenty-four months once capture and orchestration have had time to mature, against pre-deployment baselines for comparable cohorts."
              />
            </div>
            <div className="sm:pl-8">
              <p className="kicker mb-4">CAC shape</p>
              <BeforeAfter showAxis />
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-12 py-8 border-y border-line">
          <SilencePunctuation showScale />
        </div>
      </Reveal>
      <Reveal delay={0.14}>
        <p className="mt-10 font-sans text-sm text-stone max-w-xl leading-relaxed">
          Referral mechanics that show up in front of the guest muddy luxury framing. Curina&apos;s gift economy and
          private graph still produce introductions without program language, usually in the mid-twenties for mature
          cohorts, depending on operator mix.
        </p>
      </Reveal>
      <Reveal delay={0.16}>
        <div className="mt-10 sm:mt-12 curina-measure">
          <div className="pt-8 border-t border-line">
            <div className="flex flex-wrap gap-3">
              <Button
                variant="secondary"
                href="/impact"
                className="!whitespace-normal justify-start text-left"
              >
                Deeper economics and operating metrics
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

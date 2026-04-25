import { Reveal } from "@/components/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";

export function HomePhilosophyBridge() {
  return (
    <SectionShell
      id="philosophy"
      sectionNumber="02"
      kicker={<Kicker>The neglected window</Kicker>}
      meta="The relationship mostly lives between stays."
    >
      <Reveal>
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] text-anthracite max-w-3xl leading-tight">
          Most of the year is not the stay. Taste drifts. Memory fades. Competitors still slip in quietly.
        </h2>
      </Reveal>
      <Reveal delay={0.06}>
        <p className="mt-8 curina-measure curina-prose-tight">
          Curina treats the inter-stay interval as the main surface. A few sharp reinstatements of memory, with enough
          silence between them that each still lands as care, not as another line on a marketing calendar.
        </p>
      </Reveal>
      <Reveal delay={0.1}>
        <ul className="mt-8 curina-measure space-y-3 curina-prose-tight list-none border-l border-line pl-5">
          <li>
            <span className="text-anthracite font-medium">No tiers or points.</span> Intelligence stays backstage.
            People stay the face.
          </li>
          <li>
            <span className="text-anthracite font-medium">No promotional cadence</span> copied from mass retail.
          </li>
          <li>
            <span className="text-anthracite font-medium">Guests should feel understood,</span> never targeted.
          </li>
        </ul>
      </Reveal>
      <Reveal delay={0.14}>
        <div className="mt-10 sm:mt-12 curina-measure">
          <div className="pt-8 border-t border-line">
            <div className="flex flex-wrap gap-3">
              <Button variant="secondary" href="/philosophy" className="!whitespace-normal justify-start text-left">
                Read the full manifesto
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </SectionShell>
  );
}

import { Reveal } from "@/components/Reveal";
import { SectionShell } from "@/components/ui/SectionShell";
import { Kicker } from "@/components/ui/Kicker";
import { Button } from "@/components/ui/Button";

export function HomeLuxuryStrip() {
  return (
    <SectionShell
      id="operator-fit"
      sectionNumber="05"
      kicker={<Kicker>Operator fit</Kicker>}
      meta="Posture for counsel-grade brands."
    >
      <Reveal>
        <h2 className="font-display text-[clamp(1.75rem,3.5vw,2.75rem)] text-anthracite leading-tight">
          Built so Le Collectionist-grade brands do not downgrade beside Curina.
        </h2>
      </Reveal>
      <Reveal delay={0.06}>
        <ul className="mt-8 space-y-4 curina-prose-tight list-none max-w-xl">
          <li className="border-l border-accent/30 pl-4">
            No dashboards for guests, no points, no tiers, no promotional cadence copied from mass retail.
          </li>
          <li className="border-l border-line pl-4">
            Staff augmentation by design. The AI proposes. The concierge, chef, or villa manager sends.
          </li>
          <li className="border-l border-line pl-4">
            Data dignity by default: operator-owned identity, minimum capture, no third-party enrichment brokers.
          </li>
          <li className="border-l border-line pl-4">
            Commercially sensitive modeling stays in private viewing; the public surface stays editorial.
          </li>
        </ul>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="mt-10 flex flex-wrap gap-3">
          <Button variant="secondary" href="/principles">
            Principles for counsel
          </Button>
          <Button variant="secondary" href="/journal">
            Journal
          </Button>
        </div>
      </Reveal>
    </SectionShell>
  );
}

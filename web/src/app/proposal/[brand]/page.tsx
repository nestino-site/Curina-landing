import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { HeroTexture } from "@/components/HeroTexture";
import { Reveal } from "@/components/Reveal";
import { Kicker } from "@/components/ui/Kicker";
import { SectionShell } from "@/components/ui/SectionShell";
import { ProposalFlowMap } from "@/components/proposal/ProposalFlowMap";
import { ProposalOpportunity } from "@/components/proposal/ProposalOpportunity";
import { ProposalTriggerCards } from "@/components/proposal/ProposalTriggerCards";
import { ProposalReferralGiftModel } from "@/components/proposal/ProposalReferralGiftModel";
import { ProposalMetrics } from "@/components/proposal/ProposalMetrics";
import { ProposalLuxury } from "@/components/proposal/ProposalLuxury";
import { ProposalContact } from "@/components/proposal/ProposalContact";
import { proposalBrands } from "@/data/proposals";

type Props = {
  params: Promise<{ brand: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand } = await params;
  const entry = proposalBrands[brand];

  if (!entry) {
    return {
      title: "Proposal",
      robots: { index: false, follow: false },
    };
  }

  return {
    title: `Proposal for ${entry.name}`,
    description: entry.openingLine,
    robots: { index: false, follow: false },
  };
}

export default async function ProposalBrandPage({ params }: Props) {
  const { brand } = await params;
  const entry = proposalBrands[brand];

  if (!entry) notFound();

  return (
    <article>
      <div className="border-b border-line bg-ivory/65">
        <div className="shell py-2">
          <p className="font-sans text-[10px] tracking-[0.22em] uppercase text-stone">
            Private · Prepared exclusively for {entry.name} · Not for distribution
          </p>
        </div>
      </div>
      <div className="border-b border-line">
        <HeroTexture />
        <div className="border-t border-line">
          <div className="shell py-12 lg:py-16">
            <Reveal>
              <div className="mx-auto flex w-fit items-center gap-4 rounded-full border border-line bg-ivory/75 px-6 py-3">
                <span className="font-display text-[clamp(1.4rem,2.1vw,1.9rem)] leading-none text-anthracite">Curina</span>
                <span className="font-sans text-xs tracking-[0.18em] uppercase text-stone">x</span>
                {entry.logoUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={entry.logoUrl}
                    alt={entry.name}
                    className="max-h-9 w-auto object-contain opacity-90 md:max-h-10"
                  />
                ) : (
                  <span className="font-sans text-xs tracking-[0.08em] uppercase text-stone">{entry.name}</span>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </div>

      <SectionShell
        id="opportunity"
        sectionNumber="01"
        kicker={<Kicker>The opportunity</Kicker>}
        meta="The inter-stay window is where relationship equity compounds or fades."
      >
        <ProposalOpportunity />
      </SectionShell>

      <SectionShell
        id="flow"
        sectionNumber="02"
        kicker={<Kicker>How it works</Kicker>}
        meta="From fragmented signals to scored actions and measurable outcomes."
      >
        <Reveal>
          <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.5rem)] text-anthracite leading-tight max-w-3xl">
            A dual-engine AI flow: relationship memory first, orchestration second.
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="mt-10">
            <ProposalFlowMap />
          </div>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-8 curina-prose-tight max-w-3xl">
            Engine one turns guest-shared context and staff memory into a careful relationship record; engine two evaluates
            candidate gestures by ROI, action cost, and felt customer value, then routes only high-fit actions through human
            senders while feeding real outcomes back into relationship quality.
          </p>
        </Reveal>
      </SectionShell>

      <SectionShell
        id="triggers"
        sectionNumber="03"
        kicker={<Kicker>What gets triggered</Kicker>}
        meta="Signal to judgment to action, with narrative continuity preserved."
      >
        <ProposalTriggerCards />
        <ProposalReferralGiftModel />
      </SectionShell>

      <SectionShell
        id="metrics"
        sectionNumber="04"
        kicker={<Kicker>What metrics move</Kicker>}
        meta="Acquisition efficiency, engagement depth, and disciplined contact frequency."
      >
        <ProposalMetrics />
      </SectionShell>

      <SectionShell
        id="luxury"
        sectionNumber="05"
        kicker={<Kicker>Luxury preserved</Kicker>}
        meta="The operating rules that protect brand posture while scaling relationship memory."
      >
        <ProposalLuxury brandName={entry.name} />
      </SectionShell>

      <ProposalContact brand={entry} />
    </article>
  );
}

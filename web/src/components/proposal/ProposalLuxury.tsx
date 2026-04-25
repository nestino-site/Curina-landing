import { Reveal } from "@/components/Reveal";

export function ProposalLuxury({ brandName }: { brandName: string }) {
  return (
    <div className="max-w-3xl">
      <Reveal>
        <h2 className="font-display text-[clamp(1.5rem,3vw,2.15rem)] text-anthracite leading-tight">
          Built so {brandName} does not step down beside Curina.
        </h2>
      </Reveal>
      <Reveal delay={0.06}>
        <ul className="mt-8 space-y-4 curina-prose-tight list-none max-w-2xl">
          <li className="border-l border-accent/35 pl-4">
            No dashboards, tiers, points, or visible program language for guests.
          </li>
          <li className="border-l border-line pl-4">
            Every gesture travels through a human the guest already trusts.
          </li>
          <li className="border-l border-line pl-4">AI proposes, drafts, and scores. People send.</li>
          <li className="border-l border-line pl-4">
            Cadence governor enforces a hard touch ceiling per quarter; restraint is code, not policy.
          </li>
          <li className="border-l border-line pl-4">
            Operator-owned identity and zero third-party enrichment brokers.
          </li>
          <li className="border-l border-line pl-4">
            Brand value compounds inside your operator envelope as relationship memory improves.
          </li>
        </ul>
      </Reveal>
    </div>
  );
}

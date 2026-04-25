import { Reveal } from "@/components/Reveal";

const metricCards = [
  {
    eyebrow: "Acquisition cost reduction",
    value: "-88%",
    label: "vs paid/OTA benchmark (EUR 4.5k-EUR 7.5k down to EUR 0.7k)",
  },
  {
    eyebrow: "Net acquisition cost",
    value: "EUR 0.7k",
    label: "base case per new guest (no loyalty credit applied)",
  },
  {
    eyebrow: "System value uplift",
    value: "+EUR 67.7k",
    label: "base-case expected value per 100 high-value guests",
  },
  {
    eyebrow: "Efficiency ROI",
    value: "15.0x",
    label: "return on marginal experience cost",
  },
  {
    eyebrow: "Loyalty upside",
    value: "+EUR 5.6k",
    label: "optional scenario; excluded from base-case CAC and ROI",
  },
];

export function ProposalMetrics() {
  return (
    <div className="space-y-10">
      <Reveal>
        <div className="max-w-3xl">
          <h2 className="font-display text-[clamp(1.35rem,2.2vw,1.9rem)] leading-tight text-anthracite">
            Metrics that move.
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metricCards.map((metric, idx) => (
          <Reveal key={metric.eyebrow} delay={idx * 0.05}>
            <article className="rounded-3xl border border-line/75 bg-gradient-to-b from-ivory to-bone/60 p-5 shadow-[0_12px_40px_-30px_rgba(14,15,17,0.65)]">
              <p className="font-sans text-[11px] tracking-[0.08em] text-stone">{metric.eyebrow}</p>
              <p className="mt-4 font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-none text-anthracite">
                {metric.value}
              </p>
              <p className="mt-2 font-sans text-[11px] tracking-[0.06em] text-stone">{metric.label}</p>
            </article>
          </Reveal>
        ))}
      </div>

    </div>
  );
}

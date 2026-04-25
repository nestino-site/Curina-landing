import { Reveal } from "@/components/Reveal";

const metricCards = [
  {
    eyebrow: "Referral CAC",
    value: "EUR 1.9k",
    label: "gross acquisition cost",
  },
  {
    eyebrow: "Effective CAC",
    value: "-EUR 2.3k",
    label: "after sender loyalty lift",
  },
  {
    eyebrow: "System value",
    value: "~EUR 21k",
    label: "per 100 high-value guests screened",
  },
  {
    eyebrow: "ROI",
    value: "7.3x",
    label: "return on marginal experience cost",
  },
  {
    eyebrow: "Referred LTV",
    value: "+16%",
    label: "higher lifetime value",
  },
  {
    eyebrow: "Retention",
    value: "+37%",
    label: "higher referred-customer retention",
  },
  {
    eyebrow: "OTA exposure",
    value: "15-25%",
    label: "commission avoided",
  },
];

const benchmarkRows = [
  ["Avg Le Collectionist week", "~EUR 30k"],
  ["Platform revenue proxy", "EUR 7.5k"],
  ["Baseline 24-month LTV", "EUR 10.1k"],
  ["Referred 24-month LTV", "EUR 11.8k"],
  ["Gift offers accepted", "16 / 100"],
  ["Qualified friend intros", "6.2 / 100"],
  ["Expected new guests", "1.49 / 100"],
  ["Marginal experience cost", "EUR 2.9k"],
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

      <Reveal delay={0.12}>
        <section className="rounded-3xl border border-line/75 bg-ivory/65 p-5 md:p-6">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="kicker">Benchmark model</p>
              <h3 className="mt-4 font-display text-[clamp(1.2rem,2vw,1.55rem)] leading-tight text-anthracite">
                100 high-value guests screened.
              </h3>
              <p className="mt-4 font-display text-[clamp(2rem,3vw,2.6rem)] leading-none text-anthracite">~EUR 21k</p>
              <p className="mt-2 font-sans text-[11px] tracking-[0.08em] text-stone">Net system value</p>
            </div>
            <div className="rounded-2xl border border-line/70 bg-bone/45 p-4">
              <div className="divide-y divide-line/70">
                {benchmarkRows.map(([label, value]) => (
                  <div key={label} className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-4 py-3">
                    <p className="font-sans text-[11px] text-stone">{label}</p>
                    <p className="text-right font-sans text-[11px] font-medium leading-relaxed text-anthracite">{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </Reveal>

    </div>
  );
}

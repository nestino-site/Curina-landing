import { Reveal } from "@/components/Reveal";

const modelSteps = [
  {
    label: "01",
    title: "Qualify the donor guest",
    body: "Curina identifies current guests with high LTV, high relationship warmth, strong response history, and signs that they influence similar households.",
  },
  {
    label: "02",
    title: "Choose the giftable experience",
    body: "The system recommends a Le Collectionist experience the guest can offer to a friend: a private chef evening, a villa discovery weekend, a cellar moment, or a curated destination preview.",
  },
  {
    label: "03",
    title: "Score the friend fit",
    body: "Before asking, the engine estimates whether the friend's household is likely to match Le Collectionist: travel pattern, occasion, buying power, destination affinity, and social proximity.",
  },
  {
    label: "04",
    title: "Route the introduction",
    body: "The advisor gives the donor a beautiful, low-friction way to gift the experience. If the friend accepts, the handoff becomes a warm introduction, not a cold lead.",
  },
];

const mathRows = [
  ["High-value guests screened", "100"],
  ["Qualified gift donors", "28"],
  ["Gift offers accepted", "16"],
  ["Qualified friend introductions", "6.2"],
  ["Intro to first stay", "24%"],
  ["Expected new referred guests", "1.49"],
];

const qualificationSignals = [
  ["Donor warmth", "Recent high-sentiment reply, no cadence fatigue, strong advisor trust."],
  ["Gift permission", "The guest has a natural reason to give: birthday, anniversary, thank-you, or shared trip context."],
  ["Friend likelihood", "The friend appears close enough, affluent enough, and travel-aligned enough to justify the ask."],
  ["Experience fit", "The gift feels like Le Collectionist taste, not a discount or generic voucher."],
];

const acquisitionRows = [
  ["Total marginal experience cost", "16 x EUR 180 = EUR 2.9k"],
  ["Expected new guests", "6.2 x 24% = 1.49"],
  ["Gross CAC", "EUR 2.9k / 1.49 = EUR 1.9k"],
  ["Effective CAC after sender loyalty", "(EUR 2.9k - EUR 6.3k) / 1.49 = -EUR 2.3k"],
];

const loyaltyRows = [
  ["Sender loyalty lift", "28 donors x EUR 7.5k platform revenue x +3.0pp repeat lift = EUR 6.3k"],
  ["Receiver LTV premium", "Referred guests carry +16% LTV, lifting 24-month platform revenue from EUR 10.1k to EUR 11.8k."],
  ["Why receiver loyalty is higher", "The first Le Collectionist touch arrives through a trusted friend, so the relationship starts warm."],
];

const benchmarkRows = [
  ["Public booking value proxy", "Le Collectionist average week: ~EUR 30k"],
  ["Platform revenue proxy", "EUR 30k x 25% take-rate = EUR 7.5k first-stay revenue"],
  ["Baseline 24-month LTV", "EUR 7.5k x 1.35 stays = EUR 10.1k"],
  ["Referred 24-month LTV", "EUR 10.1k x 1.16 referral premium = EUR 11.8k"],
  ["Luxury travel CAC benchmark", "EUR 500-EUR 2k+ for high-touch luxury operators"],
  ["OTA-equivalent cost", "20-30% of EUR 30k booking = EUR 6k-EUR 9k"],
];

export function ProposalReferralGiftModel() {
  return (
    <Reveal delay={0.1}>
      <section className="mt-14 border-t border-line pt-12">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-start">
          <div>
            <p className="kicker">Referral gift engine</p>
            <h3 className="mt-4 max-w-2xl font-display text-[clamp(1.45rem,3vw,2.15rem)] leading-tight text-anthracite">
              The guest becomes the sender. Le Collectionist becomes the gift.
            </h3>
            <p className="mt-5 curina-prose-tight max-w-2xl">
              Curina does not randomly ask guests for referrals. It identifies the right existing customer, qualifies them
              as a high-value donor, then suggests a specific Le Collectionist experience they can give to one friend whose
              profile is likely to convert.
            </p>

            <div className="mt-7 grid gap-3">
              {modelSteps.map((step) => (
                <article
                  key={step.label}
                  className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4 rounded-2xl border border-line/70 bg-ivory/60 p-4"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-accent/35 bg-accent/10 font-sans text-[10px] tracking-[0.14em] text-anthracite">
                    {step.label}
                  </span>
                  <div>
                    <h4 className="font-display text-lg text-anthracite">{step.title}</h4>
                    <p className="mt-1 font-sans text-sm leading-relaxed text-stone">{step.body}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-accent/25 bg-accent/5 p-5">
              <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">
                Example engine recommendation
              </p>
              <p className="mt-3 font-display text-xl leading-snug text-anthracite">
                "This guest is qualified to gift a private Le Collectionist chef evening to one friend planning a
                milestone trip."
              </p>
              <div className="mt-4 grid gap-3">
                {qualificationSignals.map(([label, body]) => (
                  <div key={label} className="rounded-xl border border-line/70 bg-ivory/60 p-3">
                    <p className="font-sans text-xs font-medium text-anthracite">{label}</p>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-stone">{body}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-3xl border border-line/75 bg-gradient-to-b from-ivory to-bone/70 p-5 shadow-[0_12px_40px_-28px_rgba(14,15,17,0.65)] md:p-6">
            <div className="rounded-2xl border border-line/70 bg-ivory/60 p-4">
              <svg viewBox="0 0 720 380" role="img" aria-label="Referral gift engine flow" className="h-auto w-full">
                <rect width="720" height="380" rx="28" fill="#F6F0E6" />
                <path
                  d="M133 190C133 104 205 58 360 58C515 58 587 104 587 190C587 276 515 322 360 322C205 322 133 276 133 190Z"
                  fill="none"
                  stroke="#C7A36A"
                  strokeWidth="2"
                  strokeDasharray="7 9"
                />
                {[
                  [150, 102, "Donor Fit"],
                  [360, 62, "Experience"],
                  [570, 102, "Friend Fit"],
                  [570, 278, "Gift Sent"],
                  [360, 318, "Warm Intro"],
                  [150, 278, "New Stay"],
                ].map(([x, y, label]) => (
                  <g key={label as string}>
                    <circle cx={x as number} cy={y as number} r="48" fill="#FFF9EF" stroke="#D9C7AA" />
                    <circle cx={x as number} cy={Number(y) - 12} r="8" fill="#C7A36A" />
                    <text
                      x={x as number}
                      y={Number(y) + 16}
                      textAnchor="middle"
                      fill="#202020"
                      fontSize="18"
                      fontFamily="serif"
                    >
                      {label}
                    </text>
                  </g>
                ))}
                <g>
                  <rect x="268" y="145" width="184" height="90" rx="22" fill="#FFF9EF" stroke="#C7A36A" />
                  <text x="360" y="181" textAnchor="middle" fill="#202020" fontSize="20" fontFamily="serif">
                    Curina
                  </text>
                  <text x="360" y="207" textAnchor="middle" fill="#6D6257" fontSize="14" fontFamily="sans-serif">
                    gift referral engine
                  </text>
                </g>
              </svg>
            </div>

            <div className="mt-5 rounded-2xl border border-line/70 bg-ivory/65 p-4">
              <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">
                Cohort math: 100 current high-value guests
              </p>
              <div className="mt-4 divide-y divide-line/70">
                {mathRows.map(([label, value]) => (
                  <div key={label} className="flex items-center justify-between gap-4 py-2 font-sans text-sm">
                    <span className="text-stone">{label}</span>
                    <span className="text-right font-medium text-anthracite">{value}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-accent/25 bg-accent/5 p-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">Expected value created</p>
                <p className="mt-1 font-display text-3xl text-anthracite">EUR 21k</p>
                <p className="mt-2 font-sans text-xs leading-relaxed text-stone">
                  (1.49 referred guests x EUR 11.8k referred LTV) + EUR 6.3k sender loyalty lift - EUR 2.9k marginal
                  experience cost. This excludes softer brand equity and future second-degree referrals.
                </p>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-line/70 bg-ivory/65 p-4">
              <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">
                External benchmark comparison
              </p>
              <div className="mt-3 divide-y divide-line/70">
                {benchmarkRows.map(([label, value]) => (
                  <div key={label} className="flex items-start justify-between gap-4 py-2 font-sans text-sm">
                    <span className="max-w-[48%] text-stone">{label}</span>
                    <span className="max-w-[52%] text-right font-medium text-anthracite">{value}</span>
                  </div>
                ))}
              </div>
              <p className="mt-3 font-sans text-[11px] leading-relaxed text-stone">
                Benchmarks use public luxury travel ranges, public Le Collectionist booking-value proxies, and the common
                referral finding that referred customers show roughly +16% LTV versus non-referred customers.
              </p>
            </div>

            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-line/70 bg-ivory/65 p-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">CAC math</p>
                <div className="mt-3 divide-y divide-line/70">
                  {acquisitionRows.map(([label, value]) => (
                    <div key={label} className="py-2">
                      <p className="font-sans text-xs font-medium text-anthracite">{label}</p>
                      <p className="mt-1 font-sans text-xs leading-relaxed text-stone">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-2xl border border-line/70 bg-ivory/65 p-4">
                <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">Loyalty math</p>
                <div className="mt-3 divide-y divide-line/70">
                  {loyaltyRows.map(([label, value]) => (
                    <div key={label} className="py-2">
                      <p className="font-sans text-xs font-medium text-anthracite">{label}</p>
                      <p className="mt-1 font-sans text-xs leading-relaxed text-stone">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-line/70 bg-ivory/55 p-3">
                <p className="font-display text-2xl text-anthracite">7.3x</p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-stone">Return on marginal experience cost</p>
              </div>
              <div className="rounded-xl border border-line/70 bg-ivory/55 p-3">
                <p className="font-display text-2xl text-anthracite">EUR 1.9k</p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-stone">Gross CAC per new guest</p>
              </div>
              <div className="rounded-xl border border-line/70 bg-ivory/55 p-3">
                <p className="font-display text-2xl text-anthracite">-EUR 2.3k</p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-stone">Effective CAC after sender loyalty</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

import { Reveal } from "@/components/Reveal";

const modelSteps = [
  {
    label: "01",
    title: "Qualify the existing guest",
    body: "Curina identifies current guests with strong advisor trust, healthy cadence, and a natural reason to offer a gift.",
  },
  {
    label: "02",
    title: "Choose the giftable experience",
    body: "The system recommends a controlled Le Collectionist gesture the guest can offer to a friend: a cellar welcome, chef-signed aperitif, local preview, or curated destination note.",
  },
  {
    label: "03",
    title: "Check the recipient fit",
    body: "Before asking, the engine checks only guest-shared context: occasion, destination interest, service fit, and whether the introduction would feel welcome.",
  },
  {
    label: "04",
    title: "Route the introduction",
    body: "The advisor gives the existing guest a beautiful, low-friction way to gift the experience. If the friend accepts, the handoff becomes a warm introduction, not a cold lead.",
  },
];

const funnelRows = [
  ["Screen", "100", "high-value guests"],
  ["Gift accepted", "25", "paid gestures"],
  ["Warm intros", "18", "25 x 72%"],
  ["New guests", "6.12", "18 x 34%"],
];

const qualificationSignals = [
  ["Guest warmth", "Recent warm reply, no cadence fatigue, strong advisor trust."],
  ["Gift permission", "The guest has a natural reason to give: birthday, anniversary, thank-you, or shared trip context."],
  ["Recipient fit", "The friend appears close enough and travel-aligned enough from context the guest has chosen to share."],
  ["Experience fit", "The gift feels like Le Collectionist taste, not a discount or generic voucher."],
];

const benchmarkRows = [
  ["Paid / OTA route", "EUR 4.5k-EUR 7.5k", "OTA-equivalent CAC range (15-25% of a EUR 30k booking)."],
  ["Gift route (base case)", "EUR 0.7k", "Accepted gift cost per expected new guest, with no loyalty credit applied."],
  ["Loyalty upside (optional)", "+EUR 5.6k", "Potential sender-side uplift, shown as scenario upside only."],
];

const valueRows = [
  ["New guest value", "6.12 x EUR 11.8k", "EUR 72.2k"],
  ["Sender loyalty lift", "25 x EUR 7.5k x 3.0pp", "EUR 5.6k"],
  ["Gift cost", "25 x EUR 180", "-EUR 4.5k"],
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
              as a high-trust sender, then suggests a specific Le Collectionist experience they can give to one friend where
              the context feels natural. The model only spends money after the existing guest accepts the gift offer.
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
                &ldquo;This guest is qualified to gift a discreet Le Collectionist cellar welcome to one friend planning a
                milestone trip.&rdquo;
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
                  [150, 102, "Sender Fit"],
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
                Referral economics: 100 current high-value guests
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-stone">
                The paid action is only the accepted gift. If a guest does not accept, Curina spends nothing.
              </p>
              <div className="mt-4 grid gap-2 sm:grid-cols-4">
                {funnelRows.map(([label, value, note]) => (
                  <div key={label} className="rounded-xl border border-line/70 bg-ivory/60 p-3">
                    <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-stone">{label}</p>
                    <p className="mt-1 font-display text-2xl text-anthracite">{value}</p>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-stone">{note}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 rounded-xl border border-accent/25 bg-accent/5 p-4">
                <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div>
                    <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">
                      Expected value created
                    </p>
                    <p className="mt-1 font-display text-3xl text-anthracite">EUR 67.7k</p>
                  </div>
                  <p className="font-sans text-xs leading-relaxed text-stone md:max-w-xs md:text-right">
                    Base case excludes loyalty credit: EUR 72.2k new guest value - EUR 4.5k accepted gift cost.
                  </p>
                </div>
                <div className="mt-4 grid gap-2 md:grid-cols-3">
                  {valueRows.map(([label, formula, value]) => (
                    <div key={label} className="rounded-lg border border-line/70 bg-ivory/60 p-3">
                      <p className="font-sans text-xs font-medium text-anthracite">{label}</p>
                      <p className="mt-1 font-sans text-[11px] leading-relaxed text-stone">{formula}</p>
                      <p className="mt-2 font-display text-xl text-anthracite">{value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-5 rounded-2xl border border-line/70 bg-ivory/65 p-4">
              <p className="font-sans text-[10px] uppercase tracking-[0.16em] text-stone">
                Benchmark comparison
              </p>
              <p className="mt-2 font-sans text-xs leading-relaxed text-stone">
                The question is simple: what does it cost to create one new high-value guest?
              </p>
              <div className="mt-4 grid gap-2 md:grid-cols-3">
                {benchmarkRows.map(([label, value, note]) => (
                  <div key={label} className="rounded-xl border border-line/70 bg-ivory/60 p-3">
                    <p className="font-sans text-[10px] uppercase tracking-[0.14em] text-stone">{label}</p>
                    <p className="mt-1 font-display text-2xl text-anthracite">{value}</p>
                    <p className="mt-1 font-sans text-xs leading-relaxed text-stone">{note}</p>
                  </div>
                ))}
              </div>
              <p className="mt-3 font-sans text-[11px] leading-relaxed text-stone">
                Underlying assumptions: EUR 30k average booking value, OTA-equivalent CAC in the EUR 4.5k-EUR 7.5k range,
                and EUR 11.8k referred guest LTV over 24 months.
              </p>
            </div>

            <div className="mt-5 grid gap-3 md:grid-cols-3">
              <div className="rounded-xl border border-line/70 bg-ivory/55 p-3">
                <p className="font-display text-2xl text-anthracite">15.0x</p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-stone">Return on marginal experience cost</p>
              </div>
              <div className="rounded-xl border border-line/70 bg-ivory/55 p-3">
                <p className="font-display text-2xl text-anthracite">EUR 0.7k</p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-stone">Gift cost per new guest before loyalty credit</p>
              </div>
              <div className="rounded-xl border border-line/70 bg-ivory/55 p-3">
                <p className="font-display text-2xl text-anthracite">+EUR 5.6k</p>
                <p className="mt-1 font-sans text-xs leading-relaxed text-stone">Potential sender loyalty upside (not in base case)</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Reveal>
  );
}

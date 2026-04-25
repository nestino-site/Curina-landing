import { Reveal } from "@/components/Reveal";
import { SilencePunctuation } from "@/components/editorial/SilencePunctuation";

type ValueCard = {
  title: string;
  stat: string;
  body: string;
};

const valueCards: ValueCard[] = [
  {
    title: "New acquisition",
    stat: "~25%",
    body: "Trust-path introductions through the private gifting graph can bring new high-value guests without cold acquisition language.",
  },
  {
    title: "Brand deepening",
    stat: "Compounding",
    body: "Precisely timed gestures that feel personal strengthen attachment to the Le Collectionist brand, not only to one stay.",
  },
  {
    title: "Staying in touch",
    stat: "340+ days",
    body: "The inter-stay window remains active with deliberate silence and rare relevance, so the relationship never goes cold.",
  },
  {
    title: "Travel frequency",
    stat: "~65%",
    body: "Directional repeat within 24 months improves when belonging is reinforced between stays and companion context is preserved.",
  },
  {
    title: "Adjacent revenue",
    stat: "Mid-teens to 20s",
    body: "Upsells in yacht, wellness, and cellar experiences land as curated conversation, supporting ARPU without hurting luxury posture.",
  },
];

export function ProposalOpportunity() {
  return (
    <div>
      <Reveal>
        <h2 className="font-display text-[clamp(1.65rem,3.4vw,2.5rem)] text-anthracite leading-tight max-w-3xl">
          Five concrete levers that move acquisition, brand equity, and repeat travel.
        </h2>
      </Reveal>
      <Reveal delay={0.05}>
        <p className="mt-7 curina-prose-tight max-w-2xl">
          The relationship is won in the 340+ days between stays. These are the five outcomes this operating model is designed
          to improve.
        </p>
      </Reveal>

      <div className="mt-10 grid gap-4">
        {valueCards.map((card, idx) => {
          return (
            <Reveal key={card.title} delay={0.08 + idx * 0.05}>
              <article className="rounded-2xl border border-line/70 bg-gradient-to-r from-ivory to-bone/60 p-5 shadow-[0_8px_30px_-24px_rgba(14,15,17,0.55)] md:grid md:grid-cols-[11.5rem_1px_minmax(0,1fr)] md:items-center md:gap-6 md:p-6">
                <div className="flex flex-col justify-center">
                  <div className="h-1.5 w-10 rounded-full bg-accent/80" aria-hidden />
                  <p className="mt-4 font-display text-3xl leading-none text-anthracite md:text-[2rem]">{card.stat}</p>
                </div>
                <div className="my-4 h-px bg-line md:my-0 md:h-full md:w-px" aria-hidden />
                <div className="min-w-0">
                  <h3 className="font-display text-lg leading-snug text-anthracite md:text-xl">{card.title}</h3>
                  <p className="mt-2 curina-prose-tight text-sm leading-relaxed">{card.body}</p>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal delay={0.14}>
        <div className="mt-12 border-y border-line py-8">
          <SilencePunctuation showScale />
        </div>
      </Reveal>
    </div>
  );
}

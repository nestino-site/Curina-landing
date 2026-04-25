import { Button } from "@/components/ui/Button";
import type { ProposalBrand } from "@/data/proposals";

type Props = {
  brand: ProposalBrand;
};

export function ProposalContact({ brand }: Props) {
  return (
    <section id="contact" className="mt-24 md:mt-32 border-t border-line bg-bone/35">
      <div className="shell py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
          <div>
            <p className="kicker">Contact</p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,3.3vw,2.5rem)] text-anthracite leading-tight">
              Continue this proposal with a private conversation.
            </h2>
            <p className="mt-6 font-sans text-stone text-[17px] leading-relaxed max-w-xl">
              For {brand.name}, this can move from narrative to implementation scope in one call.
            </p>

            <div className="mt-8 space-y-2 text-sm">
              <p className="font-display text-lg text-anthracite">{brand.contactName}</p>
              <p className="font-sans text-stone">{brand.contactTitle}</p>
              <p className="font-sans text-stone">
                <a className="underline underline-offset-4 decoration-line hover:decoration-accent" href={`mailto:${brand.contactEmail}`}>
                  {brand.contactEmail}
                </a>
              </p>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button variant="primary" href={brand.calLink} target="_blank" rel="noreferrer">
                Book a call
              </Button>
            </div>
          </div>

          <blockquote className="border-l border-accent/35 pl-5 md:pl-6 font-display text-2xl md:text-3xl leading-snug text-anthracite max-w-lg">
            Every serious conversation starts with a person, not a form.
          </blockquote>
        </div>
      </div>
    </section>
  );
}

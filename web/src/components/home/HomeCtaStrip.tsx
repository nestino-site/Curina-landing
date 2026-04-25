import { Reveal } from "@/components/Reveal";
import { Button } from "@/components/ui/Button";

export function HomeCtaStrip() {
  return (
    <section className="mt-24 md:mt-32 border-t border-line bg-bone/35">
      <div className="shell py-16 md:py-20">
        <Reveal>
          <div className="max-w-3xl">
            <h2 className="font-display text-2xl md:text-3xl text-anthracite leading-tight">
              Want partnership economics, embed model, and case material? Start with a viewing.
            </h2>
            <p className="mt-6 font-sans text-stone text-[17px] leading-relaxed">
              Someone on the team replies within five working days. Private links are signed, time-limited, and you can
              pull them back when you need to.
            </p>
            <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 items-baseline">
              <Button variant="primary" href="/viewing">
                Request a viewing
              </Button>
              <span className="font-sans text-sm text-stone">or continue reading</span>
              <Button variant="ghost" href="/system">
                System
              </Button>
              <Button variant="ghost" href="/impact">
                Impact
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

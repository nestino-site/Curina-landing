import { Button } from "@/components/ui/Button";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-line bg-bone/40">
      <div className="shell py-14 flex flex-col md:flex-row md:items-start md:justify-between gap-10">
        <div>
          <p className="font-display text-xl text-anthracite">Curina</p>
          <p className="font-sans text-sm text-stone mt-3 max-w-sm leading-relaxed">
            Partnership economics, embed model, case material: request a viewing. A human on the team answers within
            five working days.
          </p>
          <p className="mt-6 text-anthracite [&_a:hover]:text-accent">
            <Button variant="ghost" href="/viewing">
              Request a viewing
            </Button>
          </p>
        </div>
        <div className="flex flex-col gap-3 font-sans text-sm text-stone">
          <Button variant="ghost" href="/legal/privacy">
            Privacy and data processing
          </Button>
          <span className="text-xs tracking-wide uppercase">© {new Date().getFullYear()} Curina</span>
        </div>
      </div>
    </footer>
  );
}

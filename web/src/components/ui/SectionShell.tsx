import type { ReactNode } from "react";
import { SectionNumber } from "@/components/ui/SectionNumber";

type EditorialGridProps = {
  meta: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * 12-column asymmetric editorial grid: 3-col meta + 9-col body.
 * Use inside `.shell` or any horizontal padding context.
 */
export function EditorialGrid({ meta, children, className = "" }: EditorialGridProps) {
  return (
    <div className={`grid grid-cols-12 gap-x-8 lg:gap-x-12 gap-y-10 ${className}`.trim()}>
      <aside className="col-span-12 lg:col-span-3 lg:sticky lg:top-28 lg:self-start">{meta}</aside>
      <div className="col-span-12 lg:col-span-9">{children}</div>
    </div>
  );
}

type SectionShellProps = {
  id?: string;
  kicker: ReactNode;
  sectionNumber?: string;
  asideVisual?: ReactNode;
  meta?: ReactNode;
  children: ReactNode;
  className?: string;
};

/**
 * Full-width section with top rule, scroll margin, and shell + editorial grid.
 */
export function SectionShell({ id, kicker, sectionNumber, asideVisual, meta, children, className = "" }: SectionShellProps) {
  return (
    <section id={id} className={`section-rule scroll-mt-24 pt-20 md:pt-28 ${className}`.trim()}>
      <div className="shell">
        <EditorialGrid
          meta={
            <>
              {kicker}
              {sectionNumber ? <SectionNumber value={sectionNumber} /> : null}
              {asideVisual ? <div className="mt-5 hidden lg:block">{asideVisual}</div> : null}
              {meta ? <div className="mt-6 font-sans text-xs text-stone leading-relaxed max-w-[14rem]">{meta}</div> : null}
            </>
          }
        >
          {children}
        </EditorialGrid>
      </div>
    </section>
  );
}

import Image from "next/image";
import { HeroSurfaceEffects } from "@/components/HeroSurfaceEffects";

/** Intrinsic pixels of the generated hero asset (matches file to avoid crop). */
const HERO_W = 1376;
const HERO_H = 768;

/**
 * Full-bleed hero still (edge-to-edge) with animated linen / sheen overlay.
 */
export function HeroTexture() {
  return (
    <div className="relative w-full bg-ivory">
      <div
        className="relative w-full overflow-hidden"
        style={{ aspectRatio: `${HERO_W} / ${HERO_H}` }}
      >
        <Image
          src="/editorial/curina-hero-brand-layer.png"
          alt="Curina, hospitality intelligence: signals refined into a taste graph, then rare human gestures."
          fill
          className="object-cover object-center"
          priority
          quality={92}
          sizes="100vw"
        />
        <HeroSurfaceEffects />
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_65%_at_50%_22%,rgba(245,241,234,0.12)_0%,transparent_55%)]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 shadow-[inset_0_-1px_0_rgba(28,27,23,0.06)]"
          aria-hidden
        />
      </div>
    </div>
  );
}

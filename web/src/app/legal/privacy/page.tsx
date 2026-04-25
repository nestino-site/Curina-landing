import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy and data processing",
};

export default function PrivacyPage() {
  return (
    <article className="shell py-16 md:py-24 max-w-2xl">
      <h1 className="font-display text-[clamp(2rem,4vw,3rem)] text-anthracite">Privacy and data processing</h1>
      <div className="mt-10 space-y-6 font-sans text-stone text-[15px] leading-relaxed">
        <p>
          This site is Curina’s public shop window. The viewing form asks for your name, role, operator, and a short note
          on what you want to see. We use that only to decide whether to extend a private viewing. We do not sell it, run
          ads off it, or bolt it onto third-party enrichment datasets.
        </p>
        <p>
          If you get a private viewing link, opening it sets a short-lived httpOnly session cookie so you can read
          protected pages. The cookie carries a signed token from us. It is not a cross-site tracker.
        </p>
        <p>
          Optional analytics use Plausible in a cookie-free configuration when{" "}
          <code className="text-anthracite text-sm">NEXT_PUBLIC_PLAUSIBLE_DOMAIN</code> is set. No Google Analytics runs on
          this property.
        </p>
        <p>
          <strong className="text-anthracite font-medium">Data processing addendum.</strong> Operators who sign with
          Curina receive a full DPA aligned to GDPR and stricter UHNW expectations. This page is a summary for visitors,
          not a substitute for executed agreements.
        </p>
        <p>
          For questions or deletion requests regarding data submitted through this site, contact the same channel you
          use for commercial correspondence with Curina.
        </p>
      </div>
    </article>
  );
}

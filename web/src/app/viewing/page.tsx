import type { Metadata } from "next";
import { Suspense } from "react";
import { ViewingForm } from "./viewing-form";
import { ViewingRevokedNotice } from "./viewing-revoked-notice";

export const metadata: Metadata = {
  title: "Request a viewing",
};

export default function ViewingPage() {
  return (
    <article className="shell py-16 md:py-24 max-w-xl">
      <h1 className="font-display text-[clamp(2rem,4vw,3rem)] text-anthracite">Request a viewing</h1>
      <p className="mt-6 font-sans text-stone text-[17px] leading-relaxed">
        Private materials cover partnership terms, economics, and case studies when we have them cleared. A person on the
        team writes back within five working days.
      </p>
      <Suspense fallback={null}>
        <ViewingRevokedNotice />
      </Suspense>
      <div className="mt-12">
        <ViewingForm />
      </div>
    </article>
  );
}

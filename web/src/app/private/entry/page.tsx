import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Private viewing",
  robots: { index: false, follow: false },
};

export default function PrivateEntryPage() {
  return (
    <article className="shell py-20 max-w-xl">
      <h1 className="font-display text-3xl text-anthracite">Private viewing</h1>
      <p className="mt-6 font-sans text-stone text-[17px] leading-relaxed">
        If we emailed you a link, open it directly. It sets a short-lived session cookie and opens the private materials.
      </p>
      <p className="mt-6 font-sans text-stone text-sm">
        <Link href="/viewing" className="text-anthracite underline underline-offset-4 decoration-line hover:decoration-accent">
          Request a viewing
        </Link>
      </p>
    </article>
  );
}

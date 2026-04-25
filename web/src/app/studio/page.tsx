import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Studio",
  robots: { index: false, follow: false },
};

export default function StudioInfoPage() {
  return (
    <article className="shell py-16 md:py-24 max-w-2xl">
      <h1 className="font-display text-[clamp(2rem,4vw,3rem)] text-anthracite">Sanity Studio</h1>
      <p className="mt-6 font-sans text-stone text-[17px] leading-relaxed">
        We do not embed the Studio bundle in this Next.js app. That keeps framework coupling low and builds predictable.
        Content still pulls from Sanity when{" "}
        <code className="text-sm text-anthracite">NEXT_PUBLIC_SANITY_PROJECT_ID</code> is set. If it is not, the Journal
        reads bundled seed essays instead.
      </p>
      <h2 className="font-display text-xl mt-12 text-anthracite">Run Studio locally</h2>
      <ol className="mt-4 list-decimal list-inside font-sans text-stone text-sm leading-relaxed space-y-2">
        <li>Create a project at sanity.io and set env vars from <code className="text-anthracite">.env.example</code>.</li>
        <li>
          From the <code className="text-anthracite">web</code> directory:{" "}
          <code className="block mt-2 bg-bone px-3 py-2 text-anthracite text-xs">npx sanity@3.68.3 dev</code>
        </li>
        <li>Publish documents to the dataset; the site reads them via the public API.</li>
      </ol>
      <p className="mt-8 font-sans text-sm text-stone">
        Hosted alternative: open your project in{" "}
        <a className="text-anthracite underline underline-offset-4" href="https://www.sanity.io/manage">
          sanity.io/manage
        </a>
        .
      </p>
    </article>
  );
}

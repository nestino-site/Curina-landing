import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { createClient } from "@sanity/client";
import groq from "groq";
import { isSanityConfigured } from "@/lib/sanity";

type Props = { params: Promise<{ slug: string }> };

const slugsQuery = groq`*[_type == "caseStudy"].slug.current`;

const query = groq`*[_type == "caseStudy" && slug.current == $slug][0]{
  title,
  "slug": slug.current,
  partnerName,
  summary,
  body
}`;

const ptComponents: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-5 font-sans text-stone text-[17px] leading-relaxed">{children}</p>,
  },
};

export async function generateStaticParams() {
  if (!isSanityConfigured()) {
    return [{ slug: "preview" }];
  }
  const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
    apiVersion: "2024-01-01",
    useCdn: true,
    token: process.env.SANITY_API_READ_TOKEN,
  });
  const slugs = await client.fetch<string[]>(slugsQuery);
  const filtered = (slugs ?? []).filter((s): s is string => Boolean(s));
  return filtered.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  if (!isSanityConfigured()) {
    return { title: "Case studies", robots: { index: false, follow: false } };
  }
  const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
    apiVersion: "2024-01-01",
    useCdn: true,
    token: process.env.SANITY_API_READ_TOKEN,
  });
  const doc = await client.fetch<{ title: string } | null>(query, { slug });
  if (!doc) return { title: "Case studies", robots: { index: false, follow: false } };
  return { title: doc.title, robots: { index: false, follow: false } };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;

  if (!isSanityConfigured()) {
    return (
      <article className="shell py-16 md:py-24 max-w-2xl">
        <h1 className="font-display text-3xl text-anthracite">Case studies</h1>
        <p className="mt-6 font-sans text-stone text-[17px] leading-relaxed">
          Named case studies appear here once a reference partner has consented and Sanity is configured. Until then, this
          page stays intentionally empty.
        </p>
        <p className="mt-6">
          <Link href="/private/partnership" className="text-sm text-anthracite underline underline-offset-4">
            Partnership overview
          </Link>
        </p>
      </article>
    );
  }

  const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production",
    apiVersion: "2024-01-01",
    useCdn: true,
    token: process.env.SANITY_API_READ_TOKEN,
  });

  const doc = await client.fetch<{
    title: string;
    partnerName?: string;
    summary?: string;
    body?: unknown;
  } | null>(query, { slug });

  if (!doc) notFound();

  return (
    <article className="shell py-16 md:py-24 max-w-2xl">
      {doc.partnerName ? (
        <p className="font-sans text-xs tracking-[0.2em] uppercase text-stone">{doc.partnerName}</p>
      ) : null}
      <h1 className="font-display text-[clamp(2rem,4vw,3rem)] text-anthracite mt-2">{doc.title}</h1>
      {doc.summary ? (
        <p className="mt-8 font-sans text-lg text-stone leading-relaxed">{doc.summary}</p>
      ) : null}
      {doc.body ? (
        <div className="mt-10">
          <PortableText value={doc.body as never} components={ptComponents} />
        </div>
      ) : null}
    </article>
  );
}

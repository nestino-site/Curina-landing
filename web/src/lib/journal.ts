import groq from "groq";
import { getSanityClient } from "./sanity";
import { journalSeeds, type JournalSeed } from "./journal-seed";

export type JournalListItem = {
  slug: string;
  title: string;
  publishedAt: string;
  excerpt: string;
};

export type JournalPost = JournalListItem & { bodyPortable?: unknown; bodyText?: string };

const listQuery = groq`*[_type == "journalPost"] | order(publishedAt desc) {
  "slug": slug.current,
  title,
  publishedAt,
  excerpt
}`;

const oneQuery = groq`*[_type == "journalPost" && slug.current == $slug][0]{
  "slug": slug.current,
  title,
  publishedAt,
  excerpt,
  body
}`;

export async function getJournalList(): Promise<JournalListItem[]> {
  const client = getSanityClient();
  if (!client) {
    return journalSeeds.map((s) => ({
      slug: s.slug,
      title: s.title,
      publishedAt: s.publishedAt,
      excerpt: s.excerpt,
    }));
  }
  return client.fetch(listQuery);
}

export async function getJournalPost(slug: string): Promise<JournalPost | null> {
  const client = getSanityClient();
  if (!client) {
    const seed = journalSeeds.find((s) => s.slug === slug);
    if (!seed) return null;
    return {
      slug: seed.slug,
      title: seed.title,
      publishedAt: seed.publishedAt,
      excerpt: seed.excerpt,
      bodyText: seed.body,
    };
  }
  const doc = await client.fetch(oneQuery, { slug });
  if (!doc) return null;
  return doc as JournalPost;
}

export function getJournalSeed(slug: string): JournalSeed | undefined {
  return journalSeeds.find((s) => s.slug === slug);
}

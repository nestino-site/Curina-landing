import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { getJournalList, getJournalPost } from "@/lib/journal";
import { Reveal } from "@/components/Reveal";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-6 font-sans text-stone text-[17px] leading-relaxed">{children}</p>,
  },
};

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  const list = await getJournalList();
  return list.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getJournalPost(slug);
  if (!post) return { title: "Journal" };
  return { title: post.title, description: post.excerpt };
}

export default async function JournalArticlePage({ params }: Props) {
  const { slug } = await params;
  const post = await getJournalPost(slug);
  if (!post) notFound();

  return (
    <article className="shell py-16 md:py-24 max-w-2xl">
      <Link href="/journal" className="font-sans text-sm text-stone hover:text-anthracite underline-offset-4 hover:underline">
        Journal
      </Link>
      <Reveal>
        <time className="block mt-6 font-sans text-xs tracking-wide text-stone" dateTime={post.publishedAt}>
          {post.publishedAt}
        </time>
        <h1 className="font-display text-[clamp(2rem,4vw,2.75rem)] leading-tight text-anthracite mt-3">{post.title}</h1>
      </Reveal>
      {post.excerpt ? (
        <Reveal>
          <p className="mt-8 font-sans text-lg text-stone leading-relaxed">{post.excerpt}</p>
        </Reveal>
      ) : null}
      <div className="mt-12">
        {post.bodyPortable ? (
          <PortableText value={post.bodyPortable as never} components={components} />
        ) : post.bodyText ? (
          post.bodyText.split("\n\n").map((para, i) => (
            <p key={i} className="mb-6 font-sans text-stone text-[17px] leading-relaxed last:mb-0">
              {para}
            </p>
          ))
        ) : null}
      </div>
    </article>
  );
}

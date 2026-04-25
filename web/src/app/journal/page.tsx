import type { Metadata } from "next";
import Link from "next/link";
import { getJournalList } from "@/lib/journal";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Journal",
};

export default async function JournalIndexPage() {
  const posts = await getJournalList();

  return (
    <article className="shell py-16 md:py-24">
      <Reveal>
        <h1 className="font-display text-[clamp(2rem,4vw,3rem)] leading-tight text-anthracite">Journal</h1>
        <p className="mt-6 max-w-2xl font-sans text-stone text-[17px] leading-relaxed">
          Slow essays on inter-stay strategy, luxury framing, and system design. Editorial rhythm, not a content calendar.
        </p>
      </Reveal>

      <ul className="mt-16 space-y-0 divide-y divide-line border-t border-line">
        {posts.map((post) => (
          <li key={post.slug} className="py-10">
            <Reveal>
              <time className="font-sans text-xs tracking-wide text-stone" dateTime={post.publishedAt}>
                {post.publishedAt}
              </time>
              <h2 className="mt-2">
                <Link
                  href={`/journal/${post.slug}`}
                  className="font-display text-2xl text-anthracite hover:text-accent transition-colors"
                >
                  {post.title}
                </Link>
              </h2>
              {post.excerpt ? (
                <p className="mt-4 max-w-2xl font-sans text-stone text-sm leading-relaxed">{post.excerpt}</p>
              ) : null}
            </Reveal>
          </li>
        ))}
      </ul>
    </article>
  );
}

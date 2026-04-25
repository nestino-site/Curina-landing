export type JournalSeed = {
  slug: string;
  title: string;
  publishedAt: string;
  excerpt: string;
  body: string;
};

export const journalSeeds: JournalSeed[] = [
  {
    slug: "the-inter-stay-window",
    title: "The inter-stay window",
    publishedAt: "2026-01-12",
    excerpt:
      "Premium operators excel at the stay itself. The other 340 days are where relationships are lost or deepened.",
    body: `Most private clients spend most of the year away from your walls. In that stretch, taste drifts, memory fades, and other houses arrive in channels that still feel personal.

Curina treats that stretch as the real design surface. Not as a marketing calendar, but as room for small, well-timed gestures that carry the same dignity as the stay they point back to.

We are not optimizing for frequency. We are optimizing for coherence, so each touch feels like the next sentence in a story the guest already believes about you.`,
  },
  {
    slug: "why-referral-language-breaks-luxury",
    title: "Why referral language breaks luxury",
    publishedAt: "2026-02-03",
    excerpt:
      "Programs that optimize for conversion train the guest to see the relationship as transactional. Luxury requires the opposite posture.",
    body: `Referral codes, tiers, and points are easy to read. That clarity helps finance. It also costs you culturally.

When a guest can sketch how you bought them, you have moved from hospitality to distribution. The emotional residue of the stay thins.

Curina pushes growth through trust and gifting, not through bright incentives hanging in the guest’s sightline. Whoever receives a gesture should not be able to name the software that nudged it.`,
  },
  {
    slug: "the-engineering-of-restraint",
    title: "The engineering of restraint",
    publishedAt: "2026-03-18",
    excerpt:
      "The hardest product decision is what not to send. Cadence and silence are first-class inputs, not absences of data.",
    body: `An engine that can always send will eventually send too much. Luxury does not forgive many mistakes.

We throw away most candidate triggers on purpose. Cadence stays scarce. Anything sensitive about a life phase waits for a human yes before it goes out the door.

Restraint is not modesty. It is what keeps the brand believable when the graph underneath knows a lot.`,
  },
];

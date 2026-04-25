export type ProposalBrand = {
  slug: string;
  name: string;
  logoUrl?: string;
  tagline: string;
  openingLine: string;
  bodyLine: string;
  contactName: string;
  contactTitle: string;
  contactEmail: string;
  calLink: string;
};

export const proposalBrands: Record<string, ProposalBrand> = {
  "le-collectionist": {
    slug: "le-collectionist",
    name: "Le Collectionist",
    logoUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdt7XE7rYLIty5lJL7KKkJd93BFU9Ei5mJCQ&s",
    tagline: "A relationship memory layer for high-trust hospitality.",
    openingLine:
      "A focused proposal on how Curina can deepen inter-stay memory, drive high-trust growth, and preserve Le Collectionist's luxury frame.",
    bodyLine:
      "This one-page narrative maps the flow from guest-shared context to careful scoring, human delivery, and measurable operating outcomes.",
    contactName: "Mosiho",
    contactTitle: "Founder, Curina",
    contactEmail: "Mustafahosseini76@gmail.com",
    calLink: "https://cal.com/your-handle",
  },
};

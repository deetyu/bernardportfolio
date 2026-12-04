/**
 * Temporary "More Selected Work" entries. To replace a placeholder with a
 * real project later: fill in `image` (import or asset name), adjust title,
 * category and description, and move detailed copy into its own case study.
 */
export type MoreWorkItem = {
  slug: string;
  title: string;
  category: string;
  description: string;
  image?: string;
};

export const moreWork: MoreWorkItem[] = [
  {
    slug: "packaging-label-design",
    title: "Packaging & Label Design",
    category: "Packaging / Label Design",
    description: "Packaging systems, product labels and production-ready artwork.",
  },
  {
    slug: "brand-identity",
    title: "Brand Identity",
    category: "Branding / Visual Identity",
    description: "Brand identities, logo systems and visual applications.",
  },
  {
    slug: "social-media-design",
    title: "Social Media Design",
    category: "Social Media / Digital Content",
    description: "Social media assets, content systems and digital campaigns.",
  },
  {
    slug: "marketing-advertising",
    title: "Marketing & Advertising",
    category: "Marketing / Advertising",
    description: "Promotional graphics, digital ads, banners and marketing collateral.",
  },
  {
    slug: "visual-campaigns",
    title: "Visual Campaigns",
    category: "Art Direction / Graphic Design",
    description: "Visual concepts and creative campaign applications.",
  },
];

export const findMoreWork = (slug?: string) => moreWork.find(item => item.slug === slug);

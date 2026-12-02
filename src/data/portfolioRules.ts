export const filters = ["All", "Identity", "Packaging", "Digital", "Campaigns"] as const;
export type ProjectFilter = typeof filters[number];
export const projectFilterMembership: Record<string, ProjectFilter[]> = {
  "arya-cosmetics": ["Identity", "Packaging", "Digital"],
  sturio: ["Identity", "Digital"],
  "ex-hacienda-de-cedros": ["Identity"],
  girasolia: ["Identity", "Campaigns"],
  "flowers-campaign": ["Campaigns", "Digital"],
  "arya-digital": ["Digital"],
  "sturio-marketing": ["Digital", "Campaigns"],
  "consumer-product": ["Packaging"],
  "craft-studio": ["Identity", "Packaging"],
  "selected-marks": ["Identity"],
};
export function matchesFilter(slug: string, filter: ProjectFilter) {
  return filter === "All" || Boolean(projectFilterMembership[slug]?.includes(filter));
}
export const navigation = [{ id: "top", label: "Home" }, { id: "projects", label: "Projects" }, { id: "systems", label: "Systems" }, { id: "process", label: "Process" }, { id: "about", label: "About" }, { id: "contact", label: "Contact" }];
export const EMAIL = "boboteme@gmail.com";
export function nextSlug(slugs: string[], current: string) {
  return slugs[(slugs.indexOf(current) + 1) % slugs.length];
}

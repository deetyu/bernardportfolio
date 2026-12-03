export const filters = ["All", "Identity", "Packaging", "Digital", "Campaigns"] as const;
export type ProjectFilter = typeof filters[number];
export const projectFilterMembership: Record<string, ProjectFilter[]> = {
  "arya-cosmetics": ["Identity", "Packaging"],
  sturio: ["Digital", "Campaigns"],
  "ex-hacienda-de-cedros": ["Identity"],
  girasolia: ["Identity", "Campaigns"],
  "consumer-product": ["Packaging"],
  "craft-studio": ["Identity", "Packaging"],
  "selected-marks": ["Identity"],
};
export function matchesFilter(slug: string, filter: ProjectFilter) {
  return filter === "All" || Boolean(projectFilterMembership[slug]?.includes(filter));
}
export const navigation = [{ id: "top", label: "Home" }, { id: "projects", label: "Projects" }, { id: "systems", label: "Systems" }, { id: "process", label: "Process" }, { id: "about", label: "About" }, { id: "contact", label: "Contact" }];
export const EMAIL = "boboteme@gmail.com";
export const selectedProjectSlugs = ["arya-cosmetics", "sturio", "ex-hacienda-de-cedros", "girasolia"];
export const additionalProjectSlugs = ["selected-marks", "consumer-product", "craft-studio"];
export const projectAliases: Record<string, string> = {
  "arya-digital": "arya-cosmetics", "sturio-marketing": "sturio", "flowers-campaign": "girasolia",
};
export function canonicalProjectSlug(slug?: string) {
  return slug ? projectAliases[slug] ?? slug : undefined;
}
export function nextSlug(slugs: string[], current: string) {
  return slugs[(slugs.indexOf(current) + 1) % slugs.length];
}

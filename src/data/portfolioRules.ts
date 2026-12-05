export const filters = ["All", "Branding", "Packaging", "Digital", "Campaigns"] as const;
export type ProjectFilter = typeof filters[number];
export type ProjectCategory = Exclude<ProjectFilter, "All">;
export function matchesFilter(project: { categories: readonly ProjectCategory[] }, filter: ProjectFilter) {
  return filter === "All" || project.categories.includes(filter);
}
export function filterProjectCollection<T extends { categories: readonly ProjectCategory[] }>(projects: readonly T[], filter: ProjectFilter): T[] {
  return projects.filter(project => matchesFilter(project, filter));
}
export const navigation = [{ id: "top", label: "Home" }, { id: "projects", label: "Projects" }, { id: "more-work", label: "More Work" }, { id: "what-i-do", label: "What I Do" }, { id: "about", label: "About" }, { id: "contact", label: "Contact" }];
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

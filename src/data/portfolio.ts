import { projects } from "./projects";
import { caseStudies } from "./caseStudies";
import { projectImage } from "./projectImages";
import { prepareEditorialSections } from "@/lib/editorialImages";
import type { ProjectSection } from "@/components/project/ProjectSections";
import arya from "@/assets/projects/arya-hero.jpg";
import sturio from "@/assets/projects/sturio-hero.jpg";
import hacienda from "@/assets/projects/hacienda-hero.jpg";
import flowers from "@/assets/projects/flowers-paid.jpg";
import consumer from "@/assets/projects/salsa-packaging.jpg";
import amigurumi from "@/assets/projects/amigurumi-hero.jpg";
import marks from "@/assets/projects/marks-hero.jpg";
import { filterProjectCollection, nextSlug, selectedProjectSlugs, additionalProjectSlugs, type ProjectFilter } from "./portfolioRules";
export { filters, navigation, EMAIL, canonicalProjectSlug, selectedProjectSlugs, additionalProjectSlugs, type ProjectFilter } from "./portfolioRules";

export const socials = [{ label: "Behance", href: "https://www.behance.net/btm20/" }, { label: "LinkedIn", href: "https://www.linkedin.com/in/bernardo-orozco/" }];

const visuals: Record<string, { image: string; family?: string }> = {
  "arya-cosmetics": { image: arya, family: "arya-cosmetics" },
  sturio: { image: sturio, family: "sturio" },
  "ex-hacienda-de-cedros": { image: hacienda, family: "ex-hacienda-de-cedros" },
  girasolia: { image: flowers, family: "girasolia" },
  "consumer-product": { image: consumer, family: "consumer-product" },
  "craft-studio": { image: amigurumi },
  "selected-marks": { image: marks },
};
const order = [...selectedProjectSlugs, ...additionalProjectSlugs];
export const portfolioProjects = order.flatMap(slug => {
  const project = projects.find(project => project.slug === slug);
  const visual = visuals[slug];
  return project && visual ? [{ ...project, ...visual, caseStudy: caseStudies[slug] }] : [];
});
export type PortfolioProject = typeof portfolioProjects[number];
export function filterProjects(filter: ProjectFilter) {
  return filterProjectCollection(portfolioProjects, filter);
}
export function nextProjectSlug(slug: string) {
  return nextSlug(portfolioProjects.map(project => project.slug), slug);
}
export function prevProjectSlug(slug: string) {
  const slugs = portfolioProjects.map(project => project.slug);
  const index = slugs.indexOf(slug);
  if (index < 0) return undefined;
  return slugs[(index - 1 + slugs.length) % slugs.length];
}

// Keep original references intact. Overlay applications only show documented images;
// proposed, unillustrated slots remain in the original case-study data for planning.
export function illustratedSections(sections: ProjectSection[], excluded: readonly string[] = []): ProjectSection[] {
  return prepareEditorialSections(sections, projectImage, excluded);
}
const identityDetails: Record<string, { palette: string; typography: string }> = {
  "arya-cosmetics": { palette: "Restrained tones supporting a clear product hierarchy.", typography: "Structured typography with a precise, professional rhythm." },
  sturio: { palette: "A consistent palette across corporate and digital communication.", typography: "A grid-led typographic hierarchy for technical information." },
  "ex-hacienda-de-cedros": { palette: "A restrained palette connected to the property's heritage.", typography: "Calligraphic typography expressing elegance and hospitality." },
  girasolia: { palette: "Warm golden tones inspired by the sunflower.", typography: "Expressive typography with a warm, distinctive character." },
  "consumer-product": { palette: "Variant color bands within a shared label architecture.", typography: "A fixed typographic structure for clear shelf recognition." },
};
export function getIdentityDetails(project: PortfolioProject) {
  return identityDetails[project.family ?? project.slug] ?? { palette: "Color specifications are not documented in the supplied case study.", typography: "Typeface specifications are not documented in the supplied case study." };
}
export const systemSteps = [
  { title: "Concept & direction", text: "A clear idea before a visual decision. Positioning, context and a direction worth following." },
  { title: "Identity & rules", text: "Marks, typography, color and layout. A shared vocabulary, not isolated pieces." },
  { title: "Applications & scale", text: "Packaging, digital and campaigns. One identity, ready for different formats and moments." },
];
export const processSteps = [
  { title: "Understand", text: "Learn about the brand, audience and project goals." },
  { title: "Define", text: "Establish the creative direction and visual approach." },
  { title: "Design", text: "Develop the identity, assets and visual system." },
  { title: "Apply", text: "Adapt and prepare the work across relevant touchpoints." },
];
export const explorations = [{ slug: "girasolia", label: "Campaign exploration" }, { slug: "selected-marks", label: "Logo refinement" }, { slug: "craft-studio", label: "Handmade, thoughtfully presented" }];
export const heroCopy = {
  label: "Portfolio · Brand identity",
  subtitle: "Senior Brand & Visual Designer",
  available: "Available for new projects",
  scroll: "Scroll ↓",
};
export const aboutCopy = {
  title: "Design with intention.",
  intro: "I'm Bernardo Orozco, a senior brand and visual designer with 8+ years of experience building identities, visual systems and packaging.",
  body: "I connect strategy with execution, taking brands from a clear idea to consistent applications across packaging, digital and campaigns.",
};

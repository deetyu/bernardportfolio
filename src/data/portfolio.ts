import { projects } from "./projects";
import { caseStudies } from "./caseStudies";
import { projectImage } from "./projectImages";
import type { ProjectSection } from "@/components/project/ProjectSections";
import arya from "@/assets/projects/arya-hero.jpg";
import sturio from "@/assets/projects/sturio-hero.jpg";
import hacienda from "@/assets/projects/hacienda-hero.jpg";
import flowers from "@/assets/projects/flowers-paid.jpg";
import aryaDigital from "@/assets/projects/arya-landing.jpg";
import sturioMarketing from "@/assets/projects/sturio-infographic.jpg";
import consumer from "@/assets/projects/salsa-packaging.jpg";
import amigurumi from "@/assets/projects/amigurumi-hero.jpg";
import marks from "@/assets/projects/marks-hero.jpg";

export const filters = ["All", "Identity", "Packaging", "Digital", "Campaigns"] as const;
export type ProjectFilter = typeof filters[number];
export const navigation = [{ id: "projects", label: "Projects" }, { id: "systems", label: "Systems" }, { id: "exploration", label: "Exploration" }, { id: "process", label: "Process" }, { id: "contact", label: "Contact" }];
export const EMAIL = "boboteme@gmail.com";
export const socials = [{ label: "Behance", href: "https://www.behance.net/btm20/" }, { label: "LinkedIn", href: "https://www.linkedin.com/in/bernardo-orozco/" }];

const visuals: Record<string, { image: string; filters: ProjectFilter[]; family?: string }> = {
  "arya-cosmetics": { image: arya, filters: ["Identity", "Packaging", "Digital"], family: "arya-cosmetics" },
  sturio: { image: sturio, filters: ["Identity", "Digital"], family: "sturio" },
  "ex-hacienda-de-cedros": { image: hacienda, filters: ["Identity"], family: "ex-hacienda-de-cedros" },
  girasolia: { image: flowers, filters: ["Identity", "Campaigns"], family: "girasolia" },
  "flowers-campaign": { image: flowers, filters: ["Campaigns", "Digital"], family: "girasolia" },
  "arya-digital": { image: aryaDigital, filters: ["Digital"], family: "arya-cosmetics" },
  "sturio-marketing": { image: sturioMarketing, filters: ["Digital", "Campaigns"], family: "sturio" },
  "consumer-product": { image: consumer, filters: ["Packaging"], family: "consumer-product" },
  "craft-studio": { image: amigurumi, filters: ["Identity", "Packaging"] },
  "selected-marks": { image: marks, filters: ["Identity"] },
};
const order = ["arya-cosmetics", "sturio", "ex-hacienda-de-cedros", "girasolia", "flowers-campaign", "arya-digital", "sturio-marketing", "consumer-product", "craft-studio", "selected-marks"];
export const portfolioProjects = order.flatMap(slug => {
  const project = projects.find(project => project.slug === slug);
  const visual = visuals[slug];
  return project && visual ? [{ ...project, ...visual, caseStudy: caseStudies[slug] }] : [];
});
export type PortfolioProject = typeof portfolioProjects[number];
export function filterProjects(filter: ProjectFilter) {
  return filter === "All" ? portfolioProjects : portfolioProjects.filter(project => project.filters.includes(filter));
}
export function nextProjectSlug(slug: string) {
  const index = portfolioProjects.findIndex(project => project.slug === slug);
  return portfolioProjects[(index + 1) % portfolioProjects.length]?.slug ?? portfolioProjects[0]?.slug;
}

// Keep original references intact. Overlay applications only show documented images;
// proposed, unillustrated slots remain in the original case-study data for planning.
export function illustratedSections(sections: ProjectSection[]): ProjectSection[] {
  return sections.map(section => ({ ...section, items: section.items.filter(item => item.image && projectImage(item.image)) })).filter(section => section.items.length > 0);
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
  { title: "Understand", text: "Context, audience and the real challenge. The right questions come first." },
  { title: "Define", text: "A central idea and a visual direction that give the project a clear foundation." },
  { title: "Build", text: "An identity system, tested across the applications where it needs to work." },
  { title: "Refine & deliver", text: "Resolve the details. Prepare the files and guidelines for consistent execution." },
];
export const explorations = [{ slug: "flowers-campaign", label: "Campaign exploration" }, { slug: "selected-marks", label: "Logo refinement" }, { slug: "craft-studio", label: "Handmade, thoughtfully presented" }];

import type { ProjectSection } from "@/components/project/ProjectSections";

// Resolve before comparing: different source names can point to the same artwork.
export function prepareEditorialSections(sections: ProjectSection[], resolve: (name: string) => string | undefined, excluded: readonly string[] = []): ProjectSection[] {
  const seen = new Set(excluded);
  return sections.flatMap(section => {
    let documented = false;
    const items = section.items.filter(item => {
      const url = item.image ? resolve(item.image) : undefined;
      if (!url) return false;
      documented = true;
      if (seen.has(url)) return false;
      seen.add(url);
      return true;
    });
    // Keep existing narrative even when its artwork already appears as the cover.
    return documented ? [{ ...section, items }] : [];
  });
}
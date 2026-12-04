import { useEffect, useState, type ReactNode } from "react";
import { Button } from "@/components/ui/button";
import { filterProjectCollection, filters, type ProjectCategory, type ProjectFilter } from "@/data/portfolioRules";
import { useLanguage } from "./LanguageProvider";

// One selection and transition can drive any number of project collections.
export function useProjectFilter() {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [displayFilter, setDisplayFilter] = useState<ProjectFilter>("All");
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (filter === displayFilter) {
      setIsTransitioning(false);
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setDisplayFilter(filter);
      return;
    }
    setIsTransitioning(true);
    const timer = window.setTimeout(() => {
      setDisplayFilter(filter);
      setIsTransitioning(false);
    }, 150);
    return () => window.clearTimeout(timer);
  }, [filter, displayFilter]);

  return { filter, displayFilter, isTransitioning, setFilter };
}

export function ProjectFilterControls({ filter, onChange }: { filter: ProjectFilter; onChange: (filter: ProjectFilter) => void }) {
  const { t } = useLanguage();
  return <div role="group" aria-label={t("Project filters")} className="flex flex-wrap gap-1">
    {filters.map(option => <Button key={option} variant="ghost" size="sm" aria-pressed={filter === option} onClick={() => onChange(option)} className={`rounded-none px-3 text-xs ${filter === option ? "bg-primary text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground" : "text-muted-foreground"}`}>{t(option)}</Button>)}
  </div>;
}

export function FilteredProjectGrid<T extends { slug: string; categories: readonly ProjectCategory[] }>({ projects, filter, isTransitioning, gridId, children }: {
  projects: readonly T[];
  filter: ProjectFilter;
  isTransitioning: boolean;
  gridId: string;
  children: (project: T, index: number) => ReactNode;
}) {
  const { t } = useLanguage();
  const shown = filterProjectCollection(projects, filter);
  return <div key={filter} data-filter-grid={gridId} aria-busy={isTransitioning} className={`portfolio-gallery-grid transition-opacity duration-150 ${isTransitioning ? "opacity-0" : "opacity-100 animate-in fade-in duration-300"}`}>
    {shown.map((project, index) => <div key={project.slug} className="h-full min-w-0">{children(project, index)}</div>)}
    {shown.length === 0 && <p className="col-span-full text-sm text-muted-foreground">{t("No projects in this category.")}</p>}
  </div>;
}
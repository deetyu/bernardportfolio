import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ProjectSections } from "@/components/project/ProjectSections";
import { ProjectImage } from "@/components/project/ProjectImage";
import { getIdentityDetails, nextProjectSlug, prevProjectSlug, type PortfolioProject } from "@/data/portfolio";
import { useLanguage } from "./LanguageProvider";
import { LanguageSwitch } from "./LanguageSwitch";

export function CaseStudyOverlay({ project, onClose }: { project?: PortfolioProject; onClose: () => void }) {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollRef.current?.scrollTo({ top: 0, behavior: "instant" }); }, [project?.slug]);
  const study = project?.caseStudy;
  const identity = project ? getIdentityDetails(project) : undefined;
  const next = project ? nextProjectSlug(project.slug) : undefined;
  const prev = project ? prevProjectSlug(project.slug) : undefined;
  const isConcept = project?.kind === "concept";

  return <Dialog.Root open={Boolean(project)} onOpenChange={open => { if (!open) onClose(); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in duration-200" />
      <Dialog.Content aria-describedby="case-overview" onCloseAutoFocus={event => { event.preventDefault(); document.querySelector<HTMLAnchorElement>(`#project-${project?.slug}`)?.focus(); }} className="portfolio-dialog fixed inset-x-0 bottom-0 top-0 z-50 flex flex-col bg-background focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-8 data-[state=open]:duration-500 md:inset-x-6 md:bottom-6 md:top-6 lg:inset-x-12">
        <div className="flex shrink-0 items-center justify-between gap-3 px-6 py-4 md:px-10">
          <Button variant="ghost" onClick={onClose} className="editorial-link h-auto rounded-none p-0 text-[11px] uppercase tracking-[0.2em] text-ink-light hover:bg-transparent hover:text-ink">
            <ArrowLeft size={14} />{t("Back to all projects")}
          </Button>
          <div className="flex items-center gap-4"><LanguageSwitch /><Dialog.Close asChild><Button variant="ghost" size="icon" className="rounded-none" aria-label={t("Close project")} title={t("Close project")}><X size={22} /></Button></Dialog.Close></div>
        </div>
        {project && study && <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          {/* 1 · Introduction: title, metadata, hero image */}
          <header className="cs-section border-t-0" style={{ paddingTop: "2.5rem" }}>
            <div className="cs-container">
              <ScrollReveal>
                <p className="portfolio-label mb-4 text-primary">{t(project.category)}</p>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:gap-10">
                  <Dialog.Title className="font-serif text-5xl leading-[1.02] md:col-span-8 md:text-6xl lg:text-7xl">
                    {t(project.title)}
                  </Dialog.Title>
                  <div className="md:col-span-4 md:col-start-9 md:pt-3">
                    <dl className="space-y-3 text-xs text-ink-muted">
                      <div><dt className="portfolio-label">{t("Project type")}</dt><dd className="mt-1">{t(isConcept ? "Concept Project" : project.kind === "collection" ? "Collection" : "Client project")}</dd></div>
                      {project.year && <div><dt className="portfolio-label">{t("Period")}</dt><dd className="mt-1">{project.year}</dd></div>}
                      <div><dt className="portfolio-label">{t("Role")}</dt><dd className="mt-1">{t(study.role)}</dd></div>
                    </dl>
                  </div>
                </div>
                {isConcept && (
                  <p className="mt-5 inline-block border border-divider px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-ink-muted">
                    {t("Independent concept project")}
                  </p>
                )}
              </ScrollReveal>
              <ScrollReveal delay={120}>
                <Dialog.Description id="case-overview" className="mt-10 max-w-2xl font-serif text-2xl leading-snug text-ink md:text-3xl">
                  {t(project.overview)}
                </Dialog.Description>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <ProjectImage src={project.image} alt={t(project.title)} loading="eager" className="mt-8 max-h-[50vh] bg-cream-dark" imageClassName="max-h-[50vh] object-contain" />
              </ScrollReveal>
            </div>
          </header>

          {/* 2 · Context: challenge / approach, two columns */}
          <section className="cs-section">
            <div className="cs-container grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-12">
              <ScrollReveal className="md:col-span-5">
                <h2 className="cs-heading mb-4">{t("The Challenge")}</h2>
                <p className="text-base leading-relaxed">{t(project.challenge)}</p>
              </ScrollReveal>
              <ScrollReveal className="md:col-span-6 md:col-start-7" delay={120}>
                <h2 className="cs-heading mb-4">{t(study.strategy ? "Creative approach" : "Delivered")}</h2>
                <p className="text-base leading-relaxed">{t(study.strategy?.description ?? project.solution)}</p>
                <ul className="mt-6 grid grid-cols-1 gap-2 text-sm text-ink-light sm:grid-cols-2">
                  {study.delivered.map(item => <li key={item} className="border-t border-divider pt-2">{t(item)}</li>)}
                </ul>
              </ScrollReveal>
            </div>
          </section>

          {/* 3 · Visual presentation + 4 · Design system (sections) */}
          <ProjectSections sections={study.sections} excludedImages={[project.image]} projectTitle={project.title} />

          {/* Identity system details, when documented */}
          {study.strategy && identity && (
            <section className="cs-section bg-cream-dark">
              <div className="cs-container grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
                <ScrollReveal>
                  <h2 className="cs-heading mb-3">{t("Palette")}</h2>
                  <p className="text-sm leading-relaxed">{t(identity.palette)}</p>
                </ScrollReveal>
                <ScrollReveal delay={120}>
                  <h2 className="cs-heading mb-3">{t("Typography")}</h2>
                  <p className="text-sm leading-relaxed">{t(identity.typography)}</p>
                </ScrollReveal>
              </div>
            </section>
          )}

          {/* 5 · Results & intention */}
          <section className="cs-section">
            <div className="cs-container max-w-3xl">
              <ScrollReveal>
                <p className="portfolio-label mb-4 text-primary">{t("Results & intention")}</p>
                <p className="font-serif text-2xl leading-snug md:text-3xl">{t(study.builtTo)}</p>
                <p className="mt-5 text-sm text-muted-foreground">{t("Design intent, not measured campaign performance.")}</p>
                {study.note && <p className="mt-3 text-sm text-muted-foreground">{t(study.note)}</p>}
              </ScrollReveal>
            </div>
          </section>

          {/* 6 · Project navigation */}
          <section className="cs-section bg-cream-dark">
            <div className="cs-container flex flex-wrap items-center justify-between gap-5">
              {prev && <Button asChild variant="ghost" className="rounded-none"><Link to={`/work/${prev}`}><ArrowLeft />{t("Previous Project")}</Link></Button>}
              <Button variant="ghost" onClick={onClose} className="rounded-none">{t("Back to all projects")}</Button>
              <Button asChild className="rounded-none"><Link to={`/work/${next ?? project.slug}`}>{t("Next Project")}<ArrowRight /></Link></Button>
            </div>
          </section>
        </div>}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}

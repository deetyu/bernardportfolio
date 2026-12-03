import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import * as Dialog from "@radix-ui/react-dialog";
import { ArrowRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectSections } from "@/components/project/ProjectSections";
import { getIdentityDetails, illustratedSections, nextProjectSlug, type PortfolioProject } from "@/data/portfolio";
import { useLanguage } from "./LanguageProvider";
import { LanguageSwitch } from "./LanguageSwitch";

export function CaseStudyOverlay({ project, onClose }: { project?: PortfolioProject; onClose: () => void }) {
  const { t } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);
  useEffect(() => { scrollRef.current?.scrollTo({ top: 0, behavior: "instant" }); }, [project?.slug]);
  const study = project?.caseStudy;
  const identity = project ? getIdentityDetails(project) : undefined;
  const next = project ? nextProjectSlug(project.slug) : undefined;
  return <Dialog.Root open={Boolean(project)} onOpenChange={open => { if (!open) onClose(); }}>
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/35 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in duration-200" />
      <Dialog.Content aria-describedby="case-overview" onCloseAutoFocus={event => { event.preventDefault(); document.querySelector<HTMLAnchorElement>(`#project-${project?.slug}`)?.focus(); }} className="portfolio-dialog fixed inset-x-0 bottom-0 top-0 z-50 flex flex-col bg-background focus:outline-none data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-bottom-8 data-[state=open]:duration-500 md:inset-x-6 md:bottom-6 md:top-6 lg:inset-x-12">
        <div className="flex shrink-0 items-center justify-between gap-3 px-6 py-4 md:px-10">
          <span className="portfolio-label">{t("Read case study →").replace(" →", "")}</span>
          <div className="flex items-center gap-4"><LanguageSwitch /><Dialog.Close asChild><Button variant="ghost" size="icon" className="rounded-none" aria-label={t("Close project")} title={t("Close project")}><X size={22} /></Button></Dialog.Close></div>
        </div>
        {project && study && <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
          <div className="cs-container px-6 pb-7 md:px-10">
            <p className="portfolio-label mb-3 text-primary">{t(project.category)}</p>
            <Dialog.Title className="font-serif text-4xl md:text-5xl font-normal">{t(project.title)}</Dialog.Title>
            <dl className="mt-4 flex flex-wrap gap-x-8 gap-y-3 text-xs text-ink-muted">
              <div><dt className="portfolio-label">{t("Project type")}</dt><dd className="mt-1">{t(project.kind === "concept" ? "Concept Project" : project.kind === "collection" ? "Collection" : "Client project")}</dd></div>
              {project.slug === "sturio" && <div><dt className="portfolio-label">{t("Period")}</dt><dd className="mt-1">{project.year}</dd></div>}
            </dl>
            <Dialog.Description id="case-overview" className="mt-5 max-w-3xl text-base leading-relaxed text-ink-light">{t(project.overview)}</Dialog.Description>
            <img src={project.image} alt={t(project.title)} className="mt-8 aspect-[16/8] max-h-[45vh] w-full object-contain bg-cream-dark" />
          </div>
          <section className="cs-section"><div className="cs-container grid gap-8 md:grid-cols-2">
            <div><h2 className="cs-heading mb-4">{t("The Challenge")}</h2><p className="text-base leading-relaxed">{t(project.challenge)}</p></div>
            <div><h2 className="cs-heading mb-4">{t("Delivered")}</h2><ul className="grid grid-cols-1 gap-2 text-sm text-ink-light sm:grid-cols-2">{study.delivered.map(item => <li key={item}>{t(item)}</li>)}</ul></div>
          </div></section>
          <section className="cs-section bg-cream-dark"><div className="cs-container">
            <p className="portfolio-label mb-5 text-primary">{t(project.slug === "sturio" ? "Creative approach" : "Identity system")}</p>
            <div className="grid gap-7 md:grid-cols-3">
              <div><h2 className="cs-heading mb-3">{t("Concept")}</h2><p className="text-sm leading-relaxed">{t(study.strategy?.description ?? project.solution)}</p></div>
              <div><h2 className="cs-heading mb-3">{t("Palette")}</h2><p className="text-sm leading-relaxed">{identity ? t(identity.palette) : ""}</p></div>
              <div><h2 className="cs-heading mb-3">{t("Typography")}</h2><p className="text-sm leading-relaxed">{identity ? t(identity.typography) : ""}</p></div>
            </div>
          </div></section>
          <ProjectSections sections={illustratedSections(study.sections)} projectTitle={project.title} />
          <section className="cs-section"><div className="cs-container max-w-3xl">
            <h2 className="cs-heading mb-4">{t("Results & intention")}</h2>
            <p className="font-serif text-xl md:text-2xl leading-relaxed">{t(study.builtTo)}</p>
            <p className="mt-4 text-sm text-muted-foreground">{t("Design intent, not measured campaign performance.")}</p>
            {study.note && <p className="mt-3 text-sm text-muted-foreground">{t(study.note)}</p>}
          </div></section>
          <div className="cs-section bg-cream-dark"><div className="cs-container flex flex-wrap items-center justify-between gap-5">
            <Button variant="ghost" onClick={onClose} className="rounded-none">{t("Back to all projects")}</Button>
            {next && <Button asChild className="rounded-none"><Link to={`/work/${next}`}>{t("Next Project")}<ArrowRight /></Link></Button>}
          </div></div>
        </div>}
      </Dialog.Content>
    </Dialog.Portal>
  </Dialog.Root>;
}

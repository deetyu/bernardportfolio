import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { ArrowUpRight, ArrowUp, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { ProjectCard } from "@/components/shared/ProjectCard";
import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader";
import { CaseStudyOverlay } from "@/components/portfolio/CaseStudyOverlay";
import { FilteredProjectGrid, ProjectFilterControls, useProjectFilter } from "@/components/portfolio/ProjectFilters";
import { useLanguage } from "@/components/portfolio/LanguageProvider";
import { useDividerReveal } from "@/hooks/useDividerReveal";
import { useIntroSequence } from "@/hooks/useIntroSequence";
import { moreWork } from "@/data/additionalWork";
import { EMAIL, aboutCopy, heroCopy, explorations, portfolioProjects, processSteps, socials, systemSteps, canonicalProjectSlug, selectedProjectSlugs, additionalProjectSlugs } from "@/data/portfolio";
import { filterProjectCollection } from "@/data/portfolioRules";
import sturioDetail from "@/assets/projects/sturio-detail-1.jpg";

function SectionTitle({ number, label, title, text }: { number: string; label: string; title: string; text?: string }) {
  const { t } = useLanguage();
  return <div className="mb-9 md:mb-12">
    <p className="portfolio-label mb-5"><span className="mr-3 text-primary">{number}</span>{t(label)}</p>
    <h2 className="portfolio-section-title">{t(title)}</h2>
    {text && <p className="mt-5 max-w-2xl text-base text-ink-light leading-relaxed">{t(text)}</p>}
  </div>;
}

function Section({ id, className = "", children }: { id: string; className?: string; children: React.ReactNode }) {
  const { ref, isDrawn } = useDividerReveal();
  return <section id={id} ref={ref} className={`portfolio-section divider-draw${isDrawn ? " is-visible" : ""} ${className}`}>{children}</section>;
}

export default function Index() {
  const { t } = useLanguage();
  const { slug } = useParams<{ slug: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const { filter, displayFilter, isTransitioning, setFilter } = useProjectFilter();
  const [copyState, setCopyState] = useState<"idle" | "copied" | "error">("idle");
  const copyTimer = useRef<ReturnType<typeof setTimeout>>();
  const overlayOrigin = useRef(location.pathname);
  const canonicalSlug = canonicalProjectSlug(slug);
  const selected = portfolioProjects.find(project => project.slug === canonicalSlug);
  const primary = portfolioProjects.filter(project => selectedProjectSlugs.includes(project.slug));
  const additional = portfolioProjects.filter(project => additionalProjectSlugs.includes(project.slug));
  const shownAdditional = filterProjectCollection(additional, displayFilter);
  const shownCount = filterProjectCollection([...portfolioProjects, ...moreWork], displayFilter).length;
  useEffect(() => {
    if (slug && canonicalSlug && slug !== canonicalSlug) navigate(`/work/${canonicalSlug}`, { replace: true });
  }, [slug, canonicalSlug, navigate]);
  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);
  useEffect(() => {
    if (location.pathname === "/work") document.getElementById("projects")?.scrollIntoView();
    if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }, [location.pathname, location.hash]);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(EMAIL); setCopyState("copied"); }
    catch { setCopyState("error"); }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyState("idle"), 4000);
  };
  const closeProject = () => navigate(overlayOrigin.current.startsWith("/work/") ? "/#projects" : overlayOrigin.current, { replace: true });
  const rememberOrigin = () => { overlayOrigin.current = location.pathname + location.hash; };

  const heroNameRef = useRef<HTMLHeadingElement>(null);
  const heroRoleRef = useRef<HTMLParagraphElement>(null);
  const { phase: introPhase, skip: skipIntro } = useIntroSequence(heroNameRef, heroRoleRef);
  const introActive = introPhase === "pre" || introPhase === "paused" || introPhase === "playing";

  return <div className="min-h-dvh bg-background text-foreground">
    <a href="#projects" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-background focus:p-3">{t("Skip to main content")}</a>
    <PortfolioHeader headerHidden={introActive} />
    <main id="top">
      <section className="hero-surface flex min-h-svh flex-col pt-24" data-hero>
        <div className="portfolio-wrap flex flex-1 flex-col items-center justify-center py-10 text-center md:py-12">
          <p ref={heroRoleRef} className={`hero-role hero-fade${introActive ? " intro-hero-role" : ""}`} style={{ animationDelay: introActive ? "0ms" : "300ms" }}>{t("Senior Brand & Visual Designer")}</p>
          <h1 ref={heroNameRef} className={`hero-name text-ink${introActive ? " intro-centered" : ""}`}>
            <span className="block overflow-hidden"><span className={`hero-name-line block${introActive ? " is-landed" : ""}`}>Bernardo</span></span>
            <span className="block overflow-hidden"><span className={`hero-name-line hero-name-line-second block${introActive ? " is-landed" : ""}`}>Orozco<span className="text-primary">.</span></span></span>
          </h1>
          <p className="hero-fade mt-7 max-w-xl text-base leading-relaxed text-ink-light md:mt-8 md:text-lg" style={{ animationDelay: "300ms" }}>{t(heroCopy.subtitle)}</p>
          <div className="hero-fade mt-7 flex flex-wrap justify-center gap-3 md:mt-8" style={{ animationDelay: "440ms" }}>
            <Button asChild variant="ink" className="h-12 min-w-36 px-6"><a href="#projects">{t("View projects")}</a></Button>
            <Button asChild variant="inkOutline" className="h-12 min-w-36 px-6"><a href="#contact">{t("Contact me")}</a></Button>
          </div>
        </div>
        <div className="hero-fade portfolio-wrap flex items-end justify-between gap-5 pb-7 pt-5 md:pb-9" style={{ animationDelay: "620ms" }}>
          <p className="flex max-w-[220px] items-center gap-2 text-[9px] uppercase tracking-[0.12em] text-ink-light md:max-w-none md:text-[10px]"><span className="hero-dot h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />{t(heroCopy.available)}</p>
          <a href="#projects" className="hero-scroll-cue shrink-0 text-[9px] uppercase tracking-[0.12em] text-ink-light md:text-[10px]">{t(heroCopy.scroll)}</a>
        </div>
      </section>

      <Section id="projects" className="pt-6 md:pt-8">
        <div className="portfolio-wrap">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div><p className="portfolio-label mb-4"><span className="mr-3 text-primary">01</span>{t("Selected projects")}</p><h2 className="portfolio-section-title">{t("Identity in context.")}</h2></div>
            <ProjectFilterControls filter={filter} onChange={setFilter} />
          </div>
          {slug && !selected && <p role="status" className="mb-6 text-primary">{t("Project not found")}. {t("This project isn't available. Explore the current selection below.")}</p>}
          <p role="status" aria-live="polite" className="sr-only">{shownCount} {t("projects shown")}</p>
          <FilteredProjectGrid projects={primary} filter={displayFilter} isTransitioning={isTransitioning} gridId="selected">
            {project => <ProjectCard id={`project-${project.slug}`} slug={project.slug} title={project.title} category={project.category} image={project.image} imageFit="cover" onOpen={rememberOrigin} />}
          </FilteredProjectGrid>
          {shownAdditional.length > 0 && <div className="mt-16 md:mt-20" data-additional-work>
            <h3 className="portfolio-label mb-7">{t("Additional Work")}</h3>
            <FilteredProjectGrid projects={additional} filter={displayFilter} isTransitioning={isTransitioning} gridId="additional">
              {project => <ProjectCard id={`project-${project.slug}`} slug={project.slug} title={project.title} category={project.category} image={project.image} imageFit="cover" badge={project.kind === "concept" ? "Concept Project" : undefined} onOpen={rememberOrigin} />}
            </FilteredProjectGrid>
          </div>}
        </div>
      </Section>

      <Section id="systems" className="bg-cream-dark">
        <div className="portfolio-wrap">
          <ScrollReveal><SectionTitle number="02" label="Systems" title="A brand is more than a logo." text="I build visual languages that stay coherent as they move between products, platforms and people." /></ScrollReveal>
          <div className="grid gap-9 md:grid-cols-12 md:items-center">
            <Link to="/work/sturio" onClick={rememberOrigin} className="group block md:col-span-7" aria-label={`${t("View Project")} — Sturio`}><img src={sturioDetail} alt={t("Corporate identity overview")} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-700 group-hover:scale-[1.01]" /></Link>
            <div className="space-y-7 md:col-span-4 md:col-start-9">{systemSteps.map((step, index) => <div key={step.title}><p className="portfolio-label mb-2 text-primary">{String(index + 1).padStart(2, "0")}</p><h3 className="text-2xl">{t(step.title)}</h3><p className="mt-3 text-sm leading-relaxed">{t(step.text)}</p></div>)}</div>
          </div>
        </div>
      </Section>

      <Section id="exploration">
        <div className="portfolio-wrap">
          <ScrollReveal><SectionTitle number="+" label="Exploration" title="Room to experiment." text="Campaign concepts, graphic studies and small details that open up new directions." /></ScrollReveal>
          <div className="grid gap-7 sm:grid-cols-3">{explorations.map(item => {
            const project = portfolioProjects.find(project => project.slug === item.slug);
            return project ? <Link key={item.slug} to={`/work/${item.slug}`} onClick={rememberOrigin} className="group block"><div className="aspect-square overflow-hidden bg-cream-dark"><img src={project.image} alt={t(item.label)} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]" /></div><div className="mt-4 flex items-baseline justify-between gap-2"><h3 className="text-xl">{t(item.label)}</h3><ArrowUpRight size={16} className="shrink-0 text-primary" /></div></Link> : null;
          })}</div>
        </div>
      </Section>

      <Section id="more-work" className="bg-cream-dark">
        <div className="portfolio-wrap">
          <ScrollReveal><SectionTitle number="+" label="More Selected Work" title="More selected work." text="A broader view of practice areas — packaging, identity, digital content, advertising and campaigns." /></ScrollReveal>
          <div className="mb-8"><ProjectFilterControls filter={filter} onChange={setFilter} /></div>
          <FilteredProjectGrid projects={moreWork} filter={displayFilter} isTransitioning={isTransitioning} gridId="temporary">
            {item =>
              <Link to={`/project/${item.slug}`} className="project-card group flex h-full flex-col focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink" aria-label={`${t(item.title)} — ${t("View Project")}`}>
                <div className="mb-4 flex aspect-[3/2] w-full items-center justify-center bg-cream-darker">
                  <span className="text-[10px] uppercase tracking-[0.2em] text-ink-muted">{t("Artwork coming soon")}</span>
                </div>
                <h3 className="font-serif text-xl leading-snug text-ink transition-opacity duration-300 group-hover:opacity-70">{t(item.title)}</h3>
                <p className="mt-1.5 text-[10px] uppercase tracking-[0.15em] text-ink-muted">{t(item.category)}</p>
              </Link>
            }
          </FilteredProjectGrid>
        </div>
      </Section>

      <Section id="process" className="bg-cream-dark">
        <div className="portfolio-wrap">
          <ScrollReveal><SectionTitle number="03" label="Process" title="Clarity at every step." text="Listen, define, build, refine. A considered process with room for collaboration." /></ScrollReveal>
          <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-4">{processSteps.map((step, index) => <div key={step.title}><span className="font-serif italic text-5xl text-primary/50">{String(index + 1).padStart(2, "0")}</span><h3 className="mt-5 text-2xl">{t(step.title)}</h3><p className="mt-3 text-sm leading-relaxed">{t(step.text)}</p></div>)}</div>
        </div>
      </Section>

      <Section id="about">
        <div className="portfolio-wrap grid gap-8 md:grid-cols-2 md:gap-16">
          <div><SectionTitle number="04" label="About" title={aboutCopy.title} /><p className="portfolio-label text-primary">{t("Senior Brand & Visual Designer")}</p><p className="mt-3 text-sm text-muted-foreground">{t("Guadalajara, Mexico · Remote")}</p></div>
          <div className="flex flex-col justify-center"><p className="font-serif text-2xl leading-relaxed md:text-3xl">{t(aboutCopy.intro)}</p><p className="mt-5 text-base leading-relaxed">{t(aboutCopy.body)}</p></div>
        </div>
      </Section>

      <Section id="contact" className="bg-cream-dark">
        <div className="portfolio-wrap">
          <ScrollReveal>
            <p className="portfolio-label mb-6"><span className="mr-3 text-primary">05</span>{t("Contact")}</p>
            <h2 className="max-w-4xl text-5xl leading-[1.02] md:text-7xl lg:text-8xl">{t("Let's make something meaningful.")}</h2>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="mt-7 max-w-xl text-base">{t("Have a project, a team or an idea in mind? I'd love to hear about it.")}</p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="mt-9 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
            <a href={`mailto:${EMAIL}`} className="break-all font-serif text-2xl text-primary md:text-4xl" aria-label={t("Send an email")}>{EMAIL}</a>
            <Button variant="ghost" className="rounded-none gap-3" onClick={copyEmail}>{copyState === "copied" ? <Check size={16} /> : <Copy size={16} />}{t(copyState === "copied" ? "Email copied" : "Copy email")}</Button>
            </div>
          </ScrollReveal>
          <p className="mt-3 min-h-6 text-sm text-muted-foreground" role="status" aria-live="polite">{copyState === "error" ? t("Couldn't copy. You can select the email or write to me directly.") : copyState === "copied" ? t("Email copied") : ""}</p>
          <div className="mt-7 flex flex-wrap gap-7">{socials.map(link => <a key={link.label} href={link.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm text-ink-light hover:text-primary">{link.label}<ArrowUpRight size={16} /></a>)}<a href="/Bernardo_Orozco_Senior_Brand_Visual_Designer_CV.pdf" download="Bernardo_Orozco_Senior_Brand_Visual_Designer_CV.pdf" className="inline-flex items-center gap-2 bg-primary px-5 py-3 text-sm text-primary-foreground transition-all duration-300 hover:bg-primary/85 hover:-translate-y-0.5">{t("Download CV")}<ArrowUpRight size={16} /></a></div>
        </div>
      </Section>
    </main>
    <footer className="bg-cream-dark py-7"><div className="portfolio-wrap flex flex-col justify-between gap-4 sm:flex-row sm:items-center"><p className="text-xs text-muted-foreground">© {new Date().getFullYear()} Bernardo Orozco {t("— All rights reserved.")}</p><a href="#top" className="inline-flex items-center gap-2 text-xs text-ink-light">{t("Back to top")}<ArrowUp size={14} /></a></div></footer>
    <CaseStudyOverlay project={selected} onClose={closeProject} />
  </div>;
}

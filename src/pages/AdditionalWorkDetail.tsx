import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProjectImage } from "@/components/project/ProjectImage";
import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader";
import { findMoreWork, moreWork } from "@/data/additionalWork";
import { useLanguage } from "@/components/portfolio/LanguageProvider";

export default function AdditionalWorkDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();
  const item = findMoreWork(slug);
  const index = moreWork.findIndex(entry => entry.slug === slug);
  const next = moreWork[(index + 1) % moreWork.length];
  const previous = moreWork[(index - 1 + moreWork.length) % moreWork.length];

  if (!item) {
    return <div className="min-h-dvh bg-background text-foreground">
      <PortfolioHeader />
      <main className="flex min-h-dvh flex-col items-center justify-center px-6 text-center">
        <h1 className="font-serif text-4xl">{t("Project not found")}</h1>
        <Link to="/#projects" className="editorial-link mt-6 inline-flex items-center gap-2 text-sm text-ink"><ArrowLeft size={14} />{t("Back to all projects")}</Link>
      </main>
    </div>;
  }

  return <div className="min-h-dvh bg-background text-foreground">
    <PortfolioHeader />
    <main className="pt-32 md:pt-40">
      <article className="portfolio-wrap pb-24">
        <Link to="/#more-work" className="editorial-link inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-ink-light hover:text-ink">
          <ArrowLeft size={14} />{t("Back to all projects")}
        </Link>
        <p className="portfolio-label mb-4 mt-10 text-primary">{t(item.category)}</p>
        <h1 className="font-serif text-5xl leading-[1.02] md:text-6xl lg:text-7xl">{t(item.title)}</h1>
        <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-light md:text-lg">{t(item.description)}</p>

        {item.image && <ProjectImage src={item.image} alt={t(item.title)} loading="eager" className="mt-10 bg-cream-dark" imageClassName="max-h-[60vh] object-contain" />}
        {item.gallery && <div className="mt-8 grid gap-6 sm:grid-cols-2">{[...new Set(item.gallery)].filter(src => src !== item.image).map((src, i) => <ProjectImage key={src} src={src} alt={`${t(item.title)} — ${i + 1}`} className="bg-cream-dark" imageClassName="aspect-[4/3] object-contain" />)}</div>}

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 pt-8">
          {previous && <Button asChild variant="ghost" className="rounded-none"><Link to={`/project/${previous.slug}`}><ArrowLeft size={14} />{t("Previous Project")}</Link></Button>}
          <Link to="/#more-work" className="editorial-link inline-flex items-center gap-2 text-sm text-ink"><ArrowLeft size={14} />{t("Back to all projects")}</Link>
          {next && <Button asChild variant="ghost" className="rounded-none"><Link to={`/project/${next.slug}`}>{t("Next Project")}<ArrowRight size={14} /></Link></Button>}
        </div>
      </article>
    </main>
  </div>;
}

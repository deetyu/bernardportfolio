import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PortfolioHeader } from "@/components/portfolio/PortfolioHeader";
import { findMoreWork, moreWork } from "@/data/additionalWork";
import { useLanguage } from "@/components/portfolio/LanguageProvider";
import { nextProjectSlug } from "@/data/portfolio";

export default function AdditionalWorkDetail() {
  const { slug } = useParams<{ slug: string }>();
  const { t } = useLanguage();
  const item = findMoreWork(slug);
  const index = moreWork.findIndex(entry => entry.slug === slug);
  const next = nextProjectSlug(slug ?? "") ?? moreWork[(index + 1) % moreWork.length];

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

        <div role="img" aria-label={`${t(item.title)} — ${t("Artwork coming soon")}`} className="mt-12 flex aspect-[16/9] w-full items-center justify-center bg-cream-dark">
          <span className="text-[11px] uppercase tracking-[0.2em] text-ink-muted">{t("Artwork coming soon")}</span>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-divider pt-8">
          <Link to="/#more-work" className="editorial-link inline-flex items-center gap-2 text-sm text-ink"><ArrowLeft size={14} />{t("Back to all projects")}</Link>
          {next && <Link to={`/work/${next.slug}`} className="editorial-link inline-flex items-center gap-2 text-sm text-ink">{t("Next Project")}<ArrowLeft size={14} className="rotate-180" /></Link>}
        </div>
      </article>
    </main>
  </div>;
}

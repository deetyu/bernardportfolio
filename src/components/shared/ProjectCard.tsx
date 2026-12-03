import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/components/portfolio/LanguageProvider";
import type { MouseEventHandler } from "react";

interface ProjectCardProps {
  slug: string;
  title: string;
  category: string;
  image: string;
  className?: string;
  aspectRatio?: "landscape" | "portrait";
  imageFit?: "cover" | "contain";
  id?: string;
  onOpen?: MouseEventHandler<HTMLAnchorElement>;
  badge?: string;
}

export function ProjectCard({
  slug,
  title,
  category,
  image,
  className,
  aspectRatio = "landscape",
  imageFit = "cover",
  id,
  onOpen,
  badge,
}: ProjectCardProps) {
  const { t } = useLanguage();
  return (
    <Link
      id={id}
      onClick={onOpen}
      to={`/work/${slug}`}
      className={cn("project-card group flex h-full flex-col focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4 focus-visible:outline-ink", className)}
    >
      {/* Image first — takes center stage */}
      <div
        className={cn(
          "relative shrink-0 overflow-hidden bg-cream-darker mb-4",
          aspectRatio === "landscape" ? "aspect-[3/2]" : "aspect-[4/5]"
        )}
      >
        <img
          src={image}
          alt={t(title)}
          loading="lazy"
          className={cn(
            "w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]",
            imageFit === "contain" && "object-contain"
          )}
        />
      </div>

      {/* Title directly under the image, Cormorant serif */}
      <h3 className="font-serif text-xl leading-snug text-ink transition-opacity duration-300 group-hover:opacity-70">
        {t(title)}
      </h3>

      {/* Small understated category label, Karla */}
      <p className="mt-1.5 text-[10px] uppercase tracking-[0.15em] text-ink-muted">
        {t(category)}
      </p>
      {badge && <p className="mt-1 text-[10px] uppercase tracking-normal text-ink-muted">{t(badge)}</p>}
    </Link>
  );
}

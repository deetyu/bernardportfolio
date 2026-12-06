import { ScrollReveal } from "@/components/shared/ScrollReveal";
import { projectImage } from "@/data/projectImages";
import { useLanguage } from "@/components/portfolio/LanguageProvider";
import { ProjectImage } from "./ProjectImage";
import { prepareEditorialSections } from "@/lib/editorialImages";

export type ProjectSectionItem = {
  image?: string;
  label?: string;
  caption?: string;
  ratio?: string;
};

/**
 * Editorial case-study layout patterns:
 * - feature: full-width hero composition for a key visual
 * - split: text column beside a large image, alternating sides
 * - two: two-image editorial pair with staggered baselines
 * - three: asymmetric trio — one large, two smaller
 * - single: alias of feature (legacy)
 */
export type ProjectSection = {
  title: string;
  kicker?: string;
  description?: string;
  footnote?: string;
  group?: "identity" | "applications";
  layout?: "single" | "feature" | "split" | "two" | "three" | "grid";
  items: ProjectSectionItem[];
};

const ratioClass: Record<string, string> = {
  landscape: "aspect-[16/10]",
  portrait: "aspect-[4/5]",
  wide: "aspect-[21/9]",
  square: "aspect-square",
  poster: "aspect-[3/4]",
};

const groupLabel: Record<string, string> = {
  identity: "Identity",
  applications: "Applications & Deliverables",
};

function Figure({ image, label, caption, ratio = "landscape", alt }: ProjectSectionItem & { alt: string }) {
  const { t } = useLanguage();
  const imageUrl = image ? projectImage(image) : undefined;
  const frameClassName = ratioClass[ratio] ?? ratioClass.landscape;
  if (!imageUrl) return null;

  return (
    <figure className="cs-figure">
      <ProjectImage src={imageUrl} alt={alt} caption={caption ? t(caption) : undefined} className={`${frameClassName} bg-cream-darker`} imageClassName="h-full object-contain" />
      {(label || caption) && (
        <figcaption className="cs-caption">
          {label && <span className="cs-label">{t(label)}</span>}
          {caption && <span className="text-sm text-ink-muted">{t(caption)}</span>}
        </figcaption>
      )}
    </figure>
  );
}

function SectionHeading({ section, index }: { section: ProjectSection; index: number }) {
  const { t } = useLanguage();
  return (
    <div>
      <p className="cs-label mb-3">
        {String(index + 1).padStart(2, "0")}
        {section.kicker && <span className="text-ink-muted"> — {t(section.kicker)}</span>}
      </p>
      <h3 className="cs-heading font-serif text-2xl leading-tight md:text-3xl">{t(section.title)}</h3>
      {section.description && <p className="cs-body mt-4">{t(section.description)}</p>}
    </div>
  );
}

export function ProjectSections({ sections, projectTitle, excludedImages = [] }: { sections: ProjectSection[]; projectTitle: string; excludedImages?: readonly string[] }) {
  const { t } = useLanguage();
  const prepared = prepareEditorialSections(sections, projectImage, excludedImages);
  const alt = (item: ProjectSectionItem) => `${t(projectTitle)} — ${t(item.label ?? "")}`;

  return (
    <>
      {prepared.map((section, i) => {
        const layout = section.layout === "single" ? "feature" : section.layout ?? "two";
        const showGroup = section.group && section.group !== prepared[i - 1]?.group;
        const reverse = i % 2 === 1;

        return (
          <section key={`${section.title}-${i}`} className="cs-section">
            <div className="cs-container">
              {showGroup && (
                <ScrollReveal>
                  <p className="cs-group">{section.group ? t(groupLabel[section.group]) : ""}</p>
                </ScrollReveal>
              )}

              {layout === "split" ? (
                <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12">
                  <ScrollReveal className={`md:col-span-4 ${reverse ? "md:order-2 md:col-start-9" : ""}`}>
                    <SectionHeading section={section} index={i} />
                  </ScrollReveal>
                  <ScrollReveal className={`md:col-span-8 ${reverse ? "md:order-1" : ""}`} delay={100}>
                    <div className="space-y-8">
                      {section.items.map((item, j) => (
                        <Figure key={`${item.image ?? item.label}-${j}`} {...item} alt={alt(item)} />
                      ))}
                    </div>
                  </ScrollReveal>
                </div>
              ) : layout === "three" ? (
                <>
                  <ScrollReveal>
                    <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-10">
                      <div className="md:col-span-5">
                        <SectionHeading section={{ ...section, description: undefined }} index={i} />
                      </div>
                      {section.description && (
                        <p className="cs-body md:col-span-6 md:col-start-7 md:pt-8">{t(section.description)}</p>
                      )}
                    </div>
                  </ScrollReveal>
                  <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                    {section.items.map((item, j) => (
                      <ScrollReveal key={`${item.image ?? item.label}-${j}`} delay={(j % 2) * 120} className={j === 0 && section.items.length === 3 ? "md:col-span-2" : ""}>
                        <Figure {...item} alt={alt(item)} />
                      </ScrollReveal>
                    ))}
                  </div>
                </>
              ) : (
                <>
                  <ScrollReveal>
                    <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-10">
                      <div className="md:col-span-5">
                        <SectionHeading section={{ ...section, description: undefined }} index={i} />
                      </div>
                      {section.description && (
                        <p className="cs-body md:col-span-6 md:col-start-7 md:pt-8">{t(section.description)}</p>
                      )}
                    </div>
                  </ScrollReveal>
                  <div className={`grid gap-8 ${layout === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : layout === "two" && section.items.length > 1 ? "grid-cols-1 md:grid-cols-2" : "grid-cols-1"}`}>
                    {section.items.map((item, j) => (
                      <ScrollReveal key={`${item.image ?? item.label}-${j}`} delay={layout === "two" ? (j % 2) * 120 : 0}>
                        <Figure {...item} alt={alt(item)} />
                      </ScrollReveal>
                    ))}
                  </div>
                </>
              )}

              {section.footnote && (
                <ScrollReveal>
                  <p className="mt-8 max-w-2xl font-serif text-lg italic text-ink md:text-xl">{t(section.footnote)}</p>
                </ScrollReveal>
              )}
            </div>
          </section>
        );
      })}
    </>
  );
}

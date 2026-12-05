# Project memory

## Product intent & audience

- Personal portfolio site for a Senior Brand & Visual Designer; audience: potential clients/collaborators.
- Bilingual (EN/ES) with an EN/ES language switcher already in place.
- User admires luudsgn (Lucía Antúnez); settled direction: distinctive "Contemporary Editorial" art direction — independent creative director's portfolio / art-directed publication: sophisticated, minimal, expressive.
- Projects and content are authoritative; never invent client info, research, strategy, results, metrics, or deliverables; preserve real-client vs. independent-concept distinction (e.g., Girasolía must be labeled as a concept).

## Brand personality & voice

- Professional, editorial, with warmth; editorial sophistication combined with portfolio clarity and usability.
- Case studies follow an image-led editorial narrative: context → challenge → creative direction → visual system → typography/color/graphic elements (only when documented) → applications/deliverables → outcome.
- Each project's storytelling adapts to its actual nature (AR·YA: identity/packaging/digital; Sturio: graphic design & marketing comms, not a brand redesign; Ex Hacienda de Cedros: heritage, typography, signage, hospitality; Girasolía: concept; Selected Marks: logo/vector work; Consumer Product: packaging concept; Amigurumi: brand direction & collateral).

## Visual design & UX direction

- Typography (locked): Cormorant Garamond = signature typeface (hero, headings, project titles, editorial statements); Karla = body, nav, metadata, buttons, UI. Barlow removed entirely.
- Paper & Ink palette preserved — do not change.
- Asymmetric layouts, generous whitespace, oversized serif used selectively; editorial details (thin dividers, numbered labels, restrained uppercase metadata).
- Case study imagery conventions: large editorial compositions, varied proportions, asymmetric/two-column arrangements, full-width artwork; captions discreet and useful; no placeholders, empty frames, filler text in image areas, or repeated filler artwork.
- Single-page narrative structure: hero → projects → collaborations/services → about → contact; editorial project detail pages per project.
- Motion: hero staggered entrance, pulsing "available" dot, scroll-reveal cards (re-animate on filter), case study overlay slides up as a sheet, contact progressive reveal, animated nav underlines; all respect `prefers-reduced-motion`.
- Language switcher UI must remain visually unchanged. Homepage, navigation, project order, and global design system must not change.

## Decisions, constraints & rationale

- Evolution, not rebuild: refine existing structure/content rather than rebuild.
- Browser tab title: "Bernardo Orozco — Portfolio · Graphic Design" (EN) / "Bernardo Orozco — Portafolio · Diseño gráfico" (ES); set in initial HTML and updated dynamically by the language provider so it follows the active language; also mirrored in the social-share (OG) title.
- Language logic: first visit auto-detects via `navigator.language` ("es*" → Spanish); manual toggle persists to `localStorage` and takes priority; auto-detect not persisted; fallback to English; `html` `lang` updated dynamically. All new copy is bilingual (EN + ES added together).
- Images resolve via `projectImages.ts` at runtime: some as files, some as `.asset.json` pointers with valid URLs — missing-file warnings in checks can be false positives for pointer images.
- Placeholders only exist in an old unrouted `ProjectDetail` page (inaccessible to visitors); they were left there.
- Bun is the test runner (not always available; passing build is the practical check).

## Open questions & assumptions

- Assumption: current asymmetric projects composition and editorial detailing match the intended expressiveness; further tuning (hero scale, section rhythm) may be requested.
- Open: whether case study pages should also adopt the asymmetric/oversized-serif treatment or keep their current editorial layout.
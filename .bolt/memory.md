# Project memory

## Product intent & audience

- Personal portfolio site for a Senior Brand & Visual Designer.
- Audience: potential clients/collaborators.
- Bilingual (EN/ES) with an EN/ES language switcher already in place.
- User admires luudsgn (Lucía Antúnez); overall direction now settled as a distinctive "Contemporary Editorial" art direction — like an independent creative director's portfolio / art-directed design publication: sophisticated, minimal, expressive.

## Brand personality & voice

- Professional, editorial, with warmth; sophisticated but not "fashion magazine" — editorial sophistication combined with portfolio clarity and usability.
- Existing projects and content are authoritative; never invent new projects or copy.

## Visual design & UX direction

- Typography (locked):
  - Cormorant Garamond = signature typeface: hero name, headings, project titles, editorial statements; elegant weights, occasional italics, no excess decoration.
  - Karla = exclusively body text, nav, metadata, buttons, UI elements.
  - Barlow (Condensed) fully removed from the project; no references remain.
- Paper & Ink color palette preserved — do not change.
- Art direction:
  - Asymmetric layouts, generous whitespace, controlled alignment; projects grid is now an asymmetric composition with varied scales and vertical offsets.
  - Oversized serif typography used selectively.
  - Editorial details: thin dividers, small numbered labels, restrained uppercase metadata.
  - Project imagery takes center stage; alternate rhythm between text-heavy and image-heavy sections.
  - Avoid: generic agency layouts, excessive rounded cards, gradients, shadows, UI decoration (overlay shadow removed; flatter, controlled aesthetic).
- Single-page narrative structure: hero → projects → collaborations/services → about → contact; editorial project detail pages with images and per-section text.
- Motion (implemented, editorial/subtle, layout untouched by animation work):
  - Hero staggered entrance; pulsing "available" dot; scroll-down cue.
  - Project cards: staggered scroll reveal, re-animate on filter change.
  - Case study overlay slides up from bottom (sheet-like).
  - Contact progressive reveal; nav links animated underline, persistent on active section.
  - All animations respect `prefers-reduced-motion`.
- Language switcher UI must remain visually unchanged.

## Decisions, constraints & rationale

- Evolution, not rebuild: preserve existing structure, content, and palette; refine type, composition, and detail.
- Language logic: first visit auto-detects via `navigator.language` ("es*" → Spanish, else English); manual toggle persists to `localStorage` and takes priority; auto-detected choice is not persisted; failures fall back to English; `html` `lang` updated dynamically.
- Bun is the test runner (not always available in dev environment; build passes is the practical check).
- Case studies share the same typographic/editorial hierarchy as the rest of the site.

## Open questions & assumptions

- Resolved: tone/scope — user confirmed a full Contemporary Editorial art direction applied incrementally over the existing site (not a from-scratch rebuild).
- Assumption: current asymmetric projects composition and editorial detailing match the intended level of expressiveness; further tuning (e.g., hero scale, section rhythm) may be requested.
- Open: whether case study pages also need the asymmetric/oversized-serif treatment or keep current editorial layout.
# Project rules

- Keep case-study narratives and section definitions in the project data layer, and render them through the shared editorial section component and `cs-*` template styles (fixed section order, group labels, reusable feature/split/two/three layouts) so every case study stays consistent.
- Keep existing project slugs stable when updating names or content so previously shared links continue to work.
- Scope Work index presentation tokens to its page wrapper and use the shared ProjectCard for aligned image/caption tracks so refinements do not restyle unrelated pages.
- Render temporary project-detail image slots through ProjectPlaceholder, preserving source assets and section image references so artwork can be restored without changing Work cards.
- Define proposed image slots without asset references and label them as pending in case-study data; this separates planned applications from documented artwork and delivered work.
- Keep the single-page portfolio's filter metadata and editorial copy in the data layer, and render shared case-study sections inside route-backed accessible dialogs so project URLs stay shareable.
- Localize visible copy through one language context and source-keyed data catalogs, persisting only the language preference locally so changing language never changes project identifiers or URLs.
- Keep consolidated project URLs as aliases to parent cases and retain unused source sections in an unimported archive so curation does not destroy artwork references or imply unverified authorship.
- Store category arrays on each project object and use the shared category predicate, controls and animated grid for every filterable portfolio collection; this keeps multi-category membership consistent without duplicate projects or navigation.
- Render homepage content directly without mounting the opening-intro layer or hook; keeping entry effects disconnected prevents hidden content and session-dependent delays.
- Resolve and deduplicate documented artwork before rendering editorial sections, excluding the cover; use the shared accessible image dialog for expansion so no project needs repeated or empty visual slots.
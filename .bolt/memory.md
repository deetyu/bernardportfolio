# Project memory

## Product intent & audience

- Personal portfolio site for a senior brand designer.
- Audience: potential clients/collaborators.
- Site is bilingual (English/Spanish) with an EN/ES language switcher already in place.
- User admires luudsgn (Lucía Antúnez) portfolio; considering a warmer, more authorial, narrative style.

## Brand personality & voice

- Current voice: professional, editorial.
- Aspirational reference (luudsgn): personal, warm, narrative copy.
- Both English and Spanish content are supported; language is selected per visitor (detection + manual switch).

## Visual design & UX direction

- Existing portfolio has editorial aesthetic: serif typography, cream background, scroll reveals.
- Reference style highlights to potentially adopt:
  - Large italic serif typography as protagonist.
  - Narrative single-page home structure: hero → projects → collaborations/services → about → contact.
  - "Colaboraciones" and "Herramientas" sections showing process.
  - Image gallery with captions.
  - Editorial project detail pages with images and per-section explanatory text.
- Language switcher UI must not be visually changed.

## Decisions, constraints & rationale

- Language initialization logic implemented:
  - First visit: read `navigator.language`; if starts with "es" → Spanish, otherwise English.
  - Manual switch via EN/ES toggle: saves choice to `localStorage`, takes priority over auto-detection on subsequent visits.
  - Detection or storage failure → fallback to English.
  - `html` `lang` attribute updated to active language.
  - Auto-detected language is NOT persisted; only manual switch choices are saved.
- Project uses Bun as test runner (not always available in dev environment; build passes).

## Open questions & assumptions

- Tone shift: full authorial/narrative restyle, or incremental visual borrowings from luudsgn?
- Scope: full home restructuring into single-page narrative flow, or selective section additions?
- Assumption: user is open to restructuring the home into a single-page narrative flow.
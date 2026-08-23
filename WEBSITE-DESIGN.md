# Website Design Doc — Warnings as UX

Design doc for the Birth By Fire website concept: the "warning manual" premise made literal in the browsing experience. This is scoped separately from the book corpus because it is a full product-design problem, not a chapter.

## Concept

The site is the digital edition of the book. Reading remains calm by default. The humor comes from the reader actively engaging with a visible mechanism, not from the interface repeatedly obstructing the prose.

The authoritative manuscript remains in `0-ORDER`. The website lives in `WEB` and renders that source; it does not become a second manuscript.

## Core mechanics

### 1. The Agreement popup

- The blocking popup is earned by `0-ORDER/1-INTRO/03-chapter-agreement.md`.
- It appears only when the reader reaches and answers the chapter's final question.
- "Sign and continue" and "Leave the frame" are equally functional choices.
- The answer persists locally without requiring an account.
- Later chapter mechanisms remain inline and optional. Repeating the blocking popup would weaken the Agreement.

### 2. Visible chapter mechanisms

- Base content remains readable.
- `[POV]`, `[one-liner mechanism]`, and `[encouragement]` become visible, optional interactions.
- The interaction reveals how the chapter is directing attention without hiding the underlying prose.
- A "just read" path remains available.
- The semantic rules and live specimens are defined in `WEB/DESIGN-SYSTEM.md` and `/formatting`.

## Product decisions

- **Location:** `WEB`, with its own package and build boundary.
- **Content:** the site hosts the actual book from `0-ORDER`.
- **Persistence:** local browser storage for reading and Agreement state.
- **Escape hatch:** always available.
- **PDF:** composed manually as a separate publication artifact. The website does not need to generate it.
- **Cover:** generated as text-free artwork, with editable typography added afterward.

## Phased plan

1. **Agreement prototype** — validate the chapter view, blocking choice, persistence, exit, and mobile layout.
2. **Markdown ingestion** — read chapters from `0-ORDER`; do not duplicate prose in React.
3. **Reader path** — implement INTRO, then the linear SELF and RELATIONAL progression with a browsable contents view after the Agreement.
4. **Marker components** — transform the three visible manuscript markers into accessible inline interactions.
5. **Cover and opening** — add final cover artwork and the entrance into INTRO.

## Status

The INTRO reader and Agreement gate exist in `WEB`. Acceptance gradually reveals PERSONAL Section A (`A-BRASKLAPP`) as chapters 04–07; later PERSONAL doctrine remains outside the current reader boundary. Production build, lint, desktop rendering, mobile rendering, persistence, and both Agreement outcomes have been validated.

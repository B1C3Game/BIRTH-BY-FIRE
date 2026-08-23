# Development Tracks

Working notes for the three active problems in Birth By Fire. This is a planning document, not book prose.

## 1. Comedic edge

Current state: content is dry deadpan and consistent, but reads as standard/generic deadpan. It needs character, not just tone.

- The mechanism is not satire aimed at the reader, self-help, or institutions — there is no external target. Full explanation now lives in [COMEDY-MECHANISM.md](COMEDY-MECHANISM.md): deadpan is a POV layer the reader steps into as a character who already made a choice; that insertion causes cognitive dissonance; held dissonance (not resolved by a punchline) produces the AHA/recognition moment. The warning content's job is only to make avoidance explicit. The center of it is a dignity question: if I'm the character who failed, do I still deserve dignity, and what would actually help me do better.
- **Picked chapters for the voice-pass pilot**: [INTRO/chapter-hardcore-mode.md](INTRO/chapter-hardcore-mode.md) (done — escalating dark-comic register), [INTRO/chapter-driving-license.md](INTRO/chapter-driving-license.md) (done — added the *härvarande* conditional-promise device per COMEDY-MECHANISM.md), [PERSONAL/chapter-avoidance.md](PERSONAL/chapter-avoidance.md) (done — conceptual substitution spectrum), [PERSONAL/chapter-walking.md](PERSONAL/chapter-walking.md) (done — full Morpheus-style reveal about public-space agency, with a practical safety net), [PERSONAL/chapter-doctrines.md](PERSONAL/chapter-doctrines.md) (done — shared intelligence as hidden-society power), [PERSONAL/chapter-focus.md](PERSONAL/chapter-focus.md) (done — restrained dry register; the "museum of unresolved obligations" is the comic pressure point without a rug-pull), and [PERSONAL/chapter-games-and-stories.md](PERSONAL/chapter-games-and-stories.md) (done — Morpheus reveal about choosing when the game is for teaching; gentleman's game as the operative model). New chapter candidate: [PERSONAL/chapter-power-and-world-shaping.md](PERSONAL/chapter-power-and-world-shaping.md), on defended capabilities, terraforming, finite land, measurement, and ships-in-the-night procedure. Compare this handful by intensity range and usable landing: plain doctrine, single reveal, staged reveal, or symbolic frame. The goal is not maximum comedy; it is awe without deception, and enough variation that the theatrical chapters remain explosive.

## 2. Website USP: warnings as UX

Full concept, mechanics, open questions, and phased plan now live in their own file: [WEBSITE-DESIGN.md](WEBSITE-DESIGN.md). This is scoped separately from the book corpus because it's a full product-design problem, not a chapter.

## 3. Structure

INTRO was the main problem area: it was built without a plan and drifted into holding the book's entire narrative map instead of just framing material.

### Fixed so far:

- Added [INTRO/chapter-hardcore-mode.md](INTRO/chapter-hardcore-mode.md) as the true Chapter 1 — adapted from `GRUNDLAG_7_HARDCORE_MODE.md`, written to open the book over the top, before responsibility/driving-license/no-one-book soften into the working frame.
- Moved the master narrative map out of INTRO to [book-content.md](book-content.md) at project root, since it spans PERSONAL and PROFESSIONAL chapters too, not just intro material.
- Trimmed the full-book spoiler outlines out of `chapter-intro-responsibility.md` and `chapter-no-one-book.md` — they now point to `book-content.md` instead of re-narrating the whole arc.
- Fixed `chapter-driving-license.md`'s claim that it follows the meme/captain-self-command chapters — those don't exist yet, so the note now says so honestly instead of implying a structure that isn't there.
- Rewrote [INTRO/README.md](INTRO/README.md) with a real reading order: hardcore-mode → intro-responsibility → driving-license → no-one-book.
- Same drift found in `PERSONAL/chapter-META.md`: it was meant to introduce META, but had absorbed two full standalone topics. Split "Dignity in Comedy and Warnings" out to [PERSONAL/chapter-dignity-in-comedy.md](PERSONAL/chapter-dignity-in-comedy.md) (now cross-referenced with [COMEDY-MECHANISM.md](COMEDY-MECHANISM.md)) and "Games and Stories as META" out to [PERSONAL/chapter-games-and-stories.md](PERSONAL/chapter-games-and-stories.md). `chapter-META.md` now holds only mutual benefit, economy, and the emotional-cost/leadership doctrine.

### **DECIDED: Narrative arc structure**

Three-act bound narrative with lightweight middle:

1. **INTRO closes at Chapter 3** ([03-chapter-agreement.md](INTRO/03-chapter-agreement.md)) — induction complete, frame is now understood (not performed)
2. **PERSONAL chapters are standalone** — no continuous immersion/roleplay. Chapters may lightly acknowledge or reference the frame, but focus is content. Reader knows they entered via the gate; frame is background context, not ongoing narrative.
3. **ENDING chapters to be written** — return to table, post-mortem reflection, closure. This gives the book a clear endpoint (solves the "keeps growing" problem).

This is deliberately lightweight and meta-aware: reader reading a book about reading a book. No false pretense of "really in society"—frame is a reading context.

### ### Still open:

- **ENDING chapters**: Need to write the post-mortem return to the table. This completes the narrative arc and provides closure (prevents infinite growth). Scope: retrospective reflection, what did this induction actually do?
- **Broken reference**: [PERSONAL/README.md](PERSONAL/README.md) lists `chapter-points-vs-constraints.md`, but that file only exists in [PROFESSIONAL](PROFESSIONAL/chapter-points-vs-constraints.md), not PERSONAL. Decide: move/duplicate the file, or fix the README link.
- **Missing chapters**: the meme and captain-self-command chapters are described in `book-content.md` but don't exist as files anywhere. Either write them or remove them from the map.
- **`THE-GAME/`**: confirmed placeholder, keep/cut decision still open — not resolved this pass.
- General structural pass still needed: which chapters are misplaced between PERSONAL/PROFESSIONAL, and whether FAQ's question list still maps cleanly to existing chapters.

## Next actions

- [ ] Write [ENDING/chapter-ending.md](ENDING/chapter-ending.md) — return to table, post-mortem/retrospective. This locks the narrative arc closed.
- [ ] Compare the five pilot chapters for range: explosive/revelatory (`hardcore-mode`, `walking`, `doctrines`), conceptual (`avoidance`), and quiet/dry (`focus`).
- [ ] Comedic voice pass on `chapter-shame-and-dissonance.md` only after the comparison, using [COMEDY-MECHANISM.md](COMEDY-MECHANISM.md).
- [ ] Prototype one page for the accept-popup + warning-shell gag (see [WEBSITE-DESIGN.md](WEBSITE-DESIGN.md)).
- [ ] Fix the `chapter-points-vs-constraints.md` reference mismatch.
- [ ] Decide: write the meme/captain-self-command chapters, or drop them from `book-content.md`.
- [ ] Decide fate of `THE-GAME/` (fill or remove).

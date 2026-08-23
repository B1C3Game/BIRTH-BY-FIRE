# Birth By Fire Formatting System

Formatting is semantic. A treatment must tell the reader what kind of intervention the book is making, not merely that a passage is important.

## Core rule

Each semantic type owns a stable combination of position, typography, color, rule, and label. No distinction may rely on color alone. A reader should be able to distinguish the types before reading their labels.

## Passage types

### Ordinary prose

- Purpose: explanation, narrative, and the author's normal voice.
- Treatment: uninterrupted book typography in the main reading column.
- Rule: this remains the dominant surface. Special formatting needs ordinary prose around it.

### Scene frame

- Purpose: establish or resume a continuous staged environment around the reader.
- Source: `[SCENE]...[/SCENE]`.
- Treatment: open composition, theatrical spacing, a scene coordinate, and no enclosing field.
- Rule: a scene frame establishes where the reader is. It does not claim that a live choice or contradiction is occurring.

### Spoken dialogue

- Purpose: a person inside the chapter frame is speaking.
- Source: a full paragraph enclosed in quotation marks; staged chapters may assign it explicitly.
- Treatment: modest left rule and indentation, upright text, quotation marks retained.
- Rule: dialogue is not a quotation block. It belongs to the scene and should not look externally sourced.

### External quotation

- Purpose: words are being carried in from a named person, work, document, or tradition.
- Source: Markdown blockquote syntax (`>`) with attribution where available.
- Treatment: open vertical space, top and bottom rules, italic text, visible attribution.
- Rule: do not use this treatment merely because a fictional or staged person speaks.

### POV insertion

- Purpose: place the reader inside a live second-person choice or contradiction.
- Source: `[POV]...[/POV]`.
- Treatment: dark field crossing most or all of the reading column, light text, explicit `ENTER POV` label.
- Rule: POV changes the reader's position. It is not a decorative pull quote and must remain uncommon.
- Distinction: a chapter may remain in second-person narrative POV without every paragraph becoming a marked POV insertion. Use a scene frame for continuous staging.

### One-liner mechanism

- Purpose: halt the chapter at a compressed reframe.
- Source: `[one-liner mechanism]...[/one-liner mechanism]`.
- Block treatment: larger centered type, strong whitespace, restrained rules, `MECHANISM` label.
- Inline treatment: heavier text with a distinct underline; no box.
- Rule: use the block treatment only when the marker owns the whole paragraph. Inline markers remain inline.

### Encouragement

- Purpose: offer validation grounded in evidence, capability, or ontology.
- Source: `[encouragement]...[/encouragement]`.
- Block treatment: cool green field, left rule, `GROUNDED SIGNAL` label.
- Inline treatment: quiet cool highlight and medium weight.
- Rule: encouragement must not resemble a warning, reward banner, or generic inspirational quote.

### Warning

- Purpose: identify risk, boundary conditions, or a likely harmful reading.
- Source: `[warning]...[/warning]` when explicit formatting is needed.
- Treatment: compact sans-serif text, amber field, dark top rule, `WARNING` label.
- Rule: not every caution becomes a warning block. Use it when misreading changes the consequence.

### Dignity warning

- Purpose: state a hard consequence without converting a condition, mistake, or failure into the reader's identity.
- Source: `[dignity-warning]...[/dignity-warning]`.
- Treatment: warm neutral field, left rule, separated consequence and re-entry paragraphs, `DIGNITY WARNING` label.
- Rule: the first movement names the consequence without softening it. The second preserves personhood, avoids inventing a cause, and identifies an available route back to agency. Without both movements, use an ordinary warning instead.

### THE-GAME

- Purpose: expose the optional symbolic, alchemical, or puzzle register.
- Source: `[THE-GAME]...[/THE-GAME]`.
- Treatment: near-black field, coordinate-like label, restrained monospaced metadata, serif body.
- Rule: it must feel like another interpretive layer, not a fantasy sidebar or advertisement.

### Document

- Purpose: present an artifact inside the book, such as the Agreement.
- Source: explicit chapter structure rather than a generic prose marker.
- Treatment: paper inside paper, document typography, identifier, internal border, and tighter measure.
- Rule: reserve this for objects the reader is meant to inspect as objects.

## Density rules

- Do not stack two major formatted blocks without ordinary prose between them unless the collision is the point.
- Use no more than one dominant field treatment in a viewport under normal reading conditions.
- Formatting may interrupt rhythm but must not interrupt access to the underlying text.
- Labels describe the book's action, not the reader's required emotion.
- Mobile keeps the semantic distinction while reducing indentation and horizontal overflow.
- Print must preserve every distinction through typography, spacing, and rules even when color is absent.

## Palette

The warm paper is provisional, not a permanent brown brand requirement. Semantic colors introduce contrast:

- oxblood: decisions, mechanisms, and procedural emphasis
- deep green: POV and institutional frame
- cool sage: grounded encouragement
- amber: warning and boundary conditions
- black: THE-GAME

The live specimen is available at `/formatting` during development.
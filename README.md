# Birth By Fire

Birth By Fire is a deadpan warning manual about adulthood, responsibility, and making progress under real constraints.

**Repository:** [github.com/B1C3Game/BIRTH-BY-FIRE](https://github.com/B1C3Game/BIRTH-BY-FIRE)

The project contains both the evolving manuscript and its web reader. Markdown remains authoritative: the reader imports chapter files directly instead of maintaining a second copy of the prose.

## Current state

The web reader currently presents chapters 01–11: the introduction, Agreement, reading orientation, META definition, and the opening self-centric chapters. The wider manuscript remains in active development beyond the current reader boundary.

The Agreement is part of the campaign and reading flow. Acceptance is stored locally in the reader's browser; it is intentional framing, not access control. Reading the public source directly is a valid alternative path.

## Project map

- [`0-ORDER`](0-ORDER/) is the authoritative ordered manuscript.
- [`1-PROSPECTS`](1-PROSPECTS/) holds material that may enter this book or a later book. Nothing there is part of the committed reading order yet.
- [`WEB`](WEB/) is the React and Vite reader.
- [`COMEDY-MECHANISM.md`](COMEDY-MECHANISM.md) defines the book's deadpan, POV, reveal, and dignity rules.
- [`1-PROSPECTS/MECHANISMS`](1-PROSPECTS/MECHANISMS/) contains worked mechanism studies drawn from existing comedy.
- [`1-PROSPECTS/PROFESSIONAL`](1-PROSPECTS/PROFESSIONAL/) contains technical and making-oriented META candidates.
- [`1-PROSPECTS/THE-GAME`](1-PROSPECTS/THE-GAME/) contains candidate Game material and hackable artifacts.
- [`WEBSITE-DESIGN.md`](WEBSITE-DESIGN.md) records the reader's product decisions and synchronization model.
- `Z-DOCUMENTS` contains development and publishing material rather than canonical book prose.

## META

META means **Most Effective Tactic Available**: the tactic that currently appears to work best for a defined result, context, and scale. "Available" keeps the claim provisional; better tactics may exist, emerge, or become usable later.

## Semantic manuscript markers

The Markdown can include semantic markers interpreted by the web reader:

- `SCENE`
- `POV`
- `one-liner mechanism`
- `encouragement`
- `warning`
- `dignity-warning`
- `THE-GAME`

These markers remain readable in plain Markdown while gaining distinct presentation and interaction in the web edition.

## Run the reader

Requirements: a current Node.js installation and npm.

```powershell
cd WEB
npm install
npm run dev
```

Vite prints the local reader URL. To validate a production build:

```powershell
npm run build
npm run lint
```

## Working model

- Edit prose in `0-ORDER`, not in React components.
- Develop uncertain material in `1-PROSPECTS`; move it into `0-ORDER` only when it belongs in the current book and has a deliberate reading position.
- Keep one substantial concept per Markdown file.
- Update [`WEB/src/chapters.ts`](WEB/src/chapters.ts) when the reader sequence changes.
- Treat the public repository as part of the reading experience.
- Keep private process notes, credentials, generated output, and dependencies out of version control.

## Status

This is an active draft and an active reader implementation. Structure, sequencing, mechanisms, and prose will continue to change as the manuscript is tested as a whole.

# Birth By Fire Web Reader

Interactive reading experience for *Birth By Fire*.

## Source boundary

The authoritative manuscript remains in `../0-ORDER`. This project renders the manuscript; it does not replace or independently edit it.

The INTRO reader imports its first three chapters directly from `0-ORDER` at build time. React owns navigation and presentation; the Markdown remains the prose source of truth.

## Commands

```powershell
npm install
npm run dev
npm run build
npm run lint
```

## Current scope

- canonical INTRO chapters 01-03
- Agreement-gated orientation chapters 04-07
- self-centric META bridge and body sequence in chapters 08-11
- mandatory dark narrative state for Hardcore Mode
- semantic Markdown rendering for dialogue, POV, and the Agreement document
- explicit Agreement action
- equal accept and decline paths
- local browser persistence
- orientation threshold after acceptance
- responsive desktop and mobile layouts

PDF production is intentionally outside this application. It may be composed manually from the same authoritative manuscript.
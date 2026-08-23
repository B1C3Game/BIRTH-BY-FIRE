import { isValidElement, type ReactNode } from 'react'
import Markdown, { type Components } from 'react-markdown'

import { withoutManuscriptHeading } from './chapters'
import ReaderFormattingGuide from './ReaderFormattingGuide'

type SemanticMarker = 'SCENE' | 'POV' | 'one-liner mechanism' | 'encouragement' | 'warning' | 'dignity-warning' | 'THE-GAME'

interface MarkdownSegment {
  content: string
  marker?: SemanticMarker
}

const markerPattern = /\[(SCENE|POV|one-liner mechanism|encouragement|warning|dignity-warning|THE-GAME)\]([\s\S]*?)\[\/\1\]/g

const markerPresentation: Record<SemanticMarker, { className: string; label: string }> = {
  SCENE: { className: 'block-scene', label: 'Scene / The room' },
  POV: { className: 'block-pov', label: 'Enter POV' },
  'one-liner mechanism': { className: 'block-mechanism', label: 'Mechanism' },
  encouragement: { className: 'block-encouragement', label: 'Grounded signal' },
  warning: { className: 'block-warning', label: 'Warning' },
  'dignity-warning': { className: 'block-dignity-warning', label: 'Dignity warning' },
  'THE-GAME': { className: 'block-game', label: 'Layer / Symbolic register' },
}

function nodeText(node: ReactNode): string {
  if (typeof node === 'string' || typeof node === 'number') return String(node)
  if (Array.isArray(node)) return node.map(nodeText).join('')
  if (isValidElement<{ children?: ReactNode }>(node)) return nodeText(node.props.children)
  return ''
}

function markdownComponents(showFormattingGuide = false): Components {
  return {
    p({ children }) {
      const text = nodeText(children).trim()
      const isDialogue = text.startsWith('"') && text.endsWith('"')

      return <p className={isDialogue ? 'dialogue' : undefined}>{children}</p>
    },
    strong({ children }) {
      const text = nodeText(children).trim()
      const isMarkerNotation = /^\[(?:SCENE|POV|one-liner mechanism|encouragement|warning|dignity-warning|THE-GAME)\].*\[\//.test(text)

      return <strong className={isMarkerNotation ? 'marker-notation' : undefined}>{children}</strong>
    },
    h2({ children }) {
      const heading = nodeText(children).trim()

      return (
        <>
          {showFormattingGuide && heading === 'Why the markers matter' && <ReaderFormattingGuide />}
          <h2>{children}</h2>
        </>
      )
    },
  }
}

function splitMarkers(source: string): MarkdownSegment[] {
  const segments: MarkdownSegment[] = []
  let cursor = 0

  for (const match of source.matchAll(markerPattern)) {
    if (match.index > cursor) segments.push({ content: source.slice(cursor, match.index) })
    segments.push({ marker: match[1] as SemanticMarker, content: match[2].trim() })
    cursor = match.index + match[0].length
  }

  if (cursor < source.length) segments.push({ content: source.slice(cursor) })
  return segments
}

function MarkdownBody({ source, enableSemanticMarkers = true, showFormattingGuide = false }: { source: string; enableSemanticMarkers?: boolean; showFormattingGuide?: boolean }) {
  const components = markdownComponents(showFormattingGuide)
  if (!enableSemanticMarkers) return <Markdown components={components}>{source}</Markdown>

  return splitMarkers(source).map((segment, index) => {
    if (!segment.marker) {
      return <Markdown components={components} key={index}>{segment.content}</Markdown>
    }

    const presentation = markerPresentation[segment.marker]
    if (segment.marker === 'SCENE') {
      return (
        <section className={presentation.className} key={index}>
          <span className="block-label">{presentation.label}</span>
          <Markdown components={components}>{segment.content}</Markdown>
        </section>
      )
    }

    return (
      <aside className={`semantic-block ${presentation.className}`} key={index}>
        <span className="block-label">{presentation.label}</span>
        <Markdown components={components}>{segment.content}</Markdown>
      </aside>
    )
  })
}

export function ChapterMarkdown({ source, enableSemanticMarkers = true, showFormattingGuide = false }: { source: string; enableSemanticMarkers?: boolean; showFormattingGuide?: boolean }) {
  return <MarkdownBody source={withoutManuscriptHeading(source)} enableSemanticMarkers={enableSemanticMarkers} showFormattingGuide={showFormattingGuide} />
}

export function AgreementMarkdown({ source }: { source: string }) {
  const [beforeDocument, document, afterDocument] = withoutManuscriptHeading(source).split(/\r?\n---\r?\n/)

  return (
    <>
      <MarkdownBody source={beforeDocument} />
      <section className="agreement-page" aria-label="Agreement document">
        <p className="document-code">BBF-A03 / VOLUNTARY FRAME</p>
        <MarkdownBody source={document} />
      </section>
      <MarkdownBody source={afterDocument} />
    </>
  )
}
import whoThisIsForSource from '../../0-ORDER/1-INTRO/01-chapter-who-this-is-for.md?raw'
import hardcoreModeSource from '../../0-ORDER/1-INTRO/02-chapter-hardcore-mode.md?raw'
import agreementSource from '../../0-ORDER/1-INTRO/03-chapter-agreement.md?raw'
import howThisBookWorksSource from '../../0-ORDER/2-PERSONAL/A-BRASKLAPP/README.md?raw'
import noOneBookSource from '../../0-ORDER/2-PERSONAL/A-BRASKLAPP/01-chapter-no-one-book.md?raw'
import dignityInComedySource from '../../0-ORDER/2-PERSONAL/A-BRASKLAPP/02-chapter-dignity-in-comedy.md?raw'
import metaSource from '../../0-ORDER/2-PERSONAL/A-BRASKLAPP/03-chapter-META.md?raw'
import startCloseSource from '../../0-ORDER/2-PERSONAL/B-SELF-CENTRIC/0-chapter-start-close.md?raw'
import exerciseCapabilitySource from '../../0-ORDER/2-PERSONAL/B-SELF-CENTRIC/0-BODY/0-chapter-exercise-capability.md?raw'
import breathingGroundingSource from '../../0-ORDER/2-PERSONAL/B-SELF-CENTRIC/0-BODY/1-chapter-breathing-and-grounding.md?raw'
import postureCognitionSource from '../../0-ORDER/2-PERSONAL/B-SELF-CENTRIC/0-BODY/2-chapter-posture-and-cognition.md?raw'

export type ChapterTheme = 'paper' | 'hardcore' | 'agreement' | 'brasklapp'
export type BookSection = 'Introduction' | 'How this book works' | 'Self-centric METAs'

export interface Chapter {
  number: string
  title: string
  eyebrow: string
  section: BookSection
  theme: ChapterTheme
  source: string
}

function manuscriptTitle(source: string) {
  const heading = source.match(/^#\s+(.+)$/m)?.[1] ?? 'Untitled'

  return heading
    .replace(/^Birth By Fire\s*[—-]\s*/, '')
    .replace(/^Chapter\s+\d+:\s*/, '')
    .replace(/^PERSONAL Section A:\s*/, '')
    .replace(/^PERSONAL:\s*/, '')
}

export function withoutManuscriptHeading(source: string) {
  return source.replace(/^#\s+.+\r?\n+/, '')
}

export const introChapters: Chapter[] = [
  {
    number: '01',
    title: manuscriptTitle(whoThisIsForSource),
    eyebrow: 'Introduction / The room',
    section: 'Introduction',
    theme: 'paper',
    source: whoThisIsForSource,
  },
  {
    number: '02',
    title: manuscriptTitle(hardcoreModeSource),
    eyebrow: 'Introduction / The warning',
    section: 'Introduction',
    theme: 'hardcore',
    source: hardcoreModeSource,
  },
  {
    number: '03',
    title: manuscriptTitle(agreementSource),
    eyebrow: 'Introduction / The gate',
    section: 'Introduction',
    theme: 'agreement',
    source: agreementSource,
  },
]

export const brasklappChapters: Chapter[] = [
  {
    number: '04',
    title: manuscriptTitle(howThisBookWorksSource),
    eyebrow: 'Orientation / Reading mechanism',
    section: 'How this book works',
    theme: 'brasklapp',
    source: howThisBookWorksSource,
  },
  {
    number: '05',
    title: manuscriptTitle(noOneBookSource),
    eyebrow: 'Orientation / Scope',
    section: 'How this book works',
    theme: 'brasklapp',
    source: noOneBookSource,
  },
  {
    number: '06',
    title: manuscriptTitle(dignityInComedySource),
    eyebrow: 'Orientation / Dignity',
    section: 'How this book works',
    theme: 'brasklapp',
    source: dignityInComedySource,
  },
  {
    number: '07',
    title: manuscriptTitle(metaSource),
    eyebrow: 'Orientation / META',
    section: 'How this book works',
    theme: 'brasklapp',
    source: metaSource,
  },
]

export const selfCentricChapters: Chapter[] = [
  {
    number: '08',
    title: manuscriptTitle(startCloseSource),
    eyebrow: 'Self-centric META / Scale',
    section: 'Self-centric METAs',
    theme: 'paper',
    source: startCloseSource,
  },
  {
    number: '09',
    title: manuscriptTitle(exerciseCapabilitySource),
    eyebrow: 'Self-centric META / Body',
    section: 'Self-centric METAs',
    theme: 'paper',
    source: exerciseCapabilitySource,
  },
  {
    number: '10',
    title: manuscriptTitle(breathingGroundingSource),
    eyebrow: 'Self-centric META / Calibration',
    section: 'Self-centric METAs',
    theme: 'paper',
    source: breathingGroundingSource,
  },
  {
    number: '11',
    title: manuscriptTitle(postureCognitionSource),
    eyebrow: 'Self-centric META / Posture',
    section: 'Self-centric METAs',
    theme: 'paper',
    source: postureCognitionSource,
  },
]

export const allChapters = [...introChapters, ...brasklappChapters, ...selfCentricChapters]
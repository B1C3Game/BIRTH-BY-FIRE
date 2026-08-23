import { useEffect, useLayoutEffect, useRef, useState } from 'react'

import './App.css'
import { AgreementMarkdown, ChapterMarkdown } from './ChapterMarkdown'
import FormattingLab from './FormattingLab'
import { allChapters, introChapters } from './chapters'

type AgreementState = 'unanswered' | 'accepted' | 'declined'

const STORAGE_KEY = 'birth-by-fire:agreement'

function readAgreementState(): AgreementState {
  const storedState = window.localStorage.getItem(STORAGE_KEY)
  return storedState === 'accepted' || storedState === 'declined'
    ? storedState
    : 'unanswered'
}

function scrollToTop() {
  const root = document.documentElement
  const previousBehavior = root.style.scrollBehavior
  root.style.scrollBehavior = 'auto'
  window.scrollTo(0, 0)
  window.requestAnimationFrame(() => {
    root.style.scrollBehavior = previousBehavior
  })
}

function ReaderApp() {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0)
  const [agreementState, setAgreementState] = useState(readAgreementState)
  const [isDialogOpen, setIsDialogOpen] = useState(false)
  const [showAgreementOutcome, setShowAgreementOutcome] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)
  const chapterNavRef = useRef<HTMLElement>(null)
  const visibleChapters = agreementState === 'accepted' ? allChapters : introChapters
  const activeChapter = visibleChapters[activeChapterIndex]
  const isAgreement = activeChapter.theme === 'agreement'
  const isHardcore = activeChapter.theme === 'hardcore'
  const isBrasklapp = activeChapter.theme === 'brasklapp'
  const isSelfCentric = activeChapter.section === 'Self-centric METAs'

  useLayoutEffect(() => {
    scrollToTop()
  }, [activeChapterIndex, showAgreementOutcome])

  useLayoutEffect(() => {
    const navigation = chapterNavRef.current
    const activeButton = navigation?.querySelector<HTMLElement>('[aria-current="step"]')
    if (!navigation || !activeButton) return

    navigation.scrollLeft = activeButton.offsetLeft
      - (navigation.clientWidth - activeButton.clientWidth) / 2
  }, [activeChapterIndex, visibleChapters.length])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isDialogOpen && !dialog.open) dialog.showModal()
    if (!isDialogOpen && dialog.open) dialog.close()
  }, [isDialogOpen])

  function goToChapter(index: number) {
    setActiveChapterIndex(index)
    setShowAgreementOutcome(false)
  }

  function answerAgreement(answer: AgreementState) {
    window.localStorage.setItem(STORAGE_KEY, answer)
    setAgreementState(answer)
    setIsDialogOpen(false)
    setShowAgreementOutcome(true)
  }

  function resetReader() {
    window.localStorage.removeItem(STORAGE_KEY)
    setAgreementState('unanswered')
    setIsDialogOpen(false)
    setShowAgreementOutcome(false)
    goToChapter(0)
  }

  if (showAgreementOutcome && agreementState === 'declined') {
    return (
      <main className="departure" aria-labelledby="departure-title">
        <p className="eyebrow">Birth By Fire</p>
        <h1 id="departure-title">You left the frame.</h1>
        <p>Nothing further is required.</p>
        <button className="text-button" type="button" onClick={() => goToChapter(2)}>
          Return to the agreement
        </button>
      </main>
    )
  }

  if (showAgreementOutcome && agreementState === 'accepted') {
    return (
      <main className="threshold" aria-labelledby="threshold-title">
        <p className="eyebrow">Permission granted / Personal</p>
        <p className="folio">04</p>
        <h1 id="threshold-title">You may continue.</h1>
        <p className="threshold-copy">
          The frame is understood. The orientation makes the book's machinery
          visible: scope, META, comedy, and dignity.
        </p>
        <div className="threshold-actions">
          <button className="answer-button" type="button" onClick={() => goToChapter(3)}>
            Enter the orientation
          </button>
          <button className="text-button" type="button" onClick={() => goToChapter(2)}>
            Review the agreement
          </button>
        </div>
      </main>
    )
  }

  return (
    <div className={`reader-shell theme-${activeChapter.theme}`}>
      <header className="reader-header">
        <button className="wordmark" type="button" onClick={() => goToChapter(0)}>
          Birth By Fire
        </button>
        <p>{activeChapter.section} / {activeChapter.number}</p>
        <button className="header-action" type="button" onClick={resetReader}>
          Reset
        </button>
      </header>

      <nav ref={chapterNavRef} className="reader-progress" aria-label="Available book chapters">
        {visibleChapters.map((chapter, index) => (
          <button
            className={index < activeChapterIndex ? 'complete' : undefined}
            aria-current={index === activeChapterIndex ? 'step' : undefined}
            data-section-start={index === 3 ? 'personal' : undefined}
            key={chapter.number}
            type="button"
            onClick={() => goToChapter(index)}
          >
            <span>{chapter.number}</span> {chapter.title}
          </button>
        ))}
      </nav>

      <main className="chapter-layout">
        <aside className="chapter-index" aria-label="Current position">
          <p>Chapter</p>
          <strong>{activeChapter.number}</strong>
          <span>{activeChapter.title}</span>
        </aside>

        <article className="chapter" key={activeChapter.number}>
          <p className="eyebrow">{activeChapter.eyebrow}</p>
          <h1 id="chapter-title">{activeChapter.title}</h1>

          {isAgreement
            ? <AgreementMarkdown source={activeChapter.source} />
            : <ChapterMarkdown
                source={activeChapter.source}
                enableSemanticMarkers={!isBrasklapp}
                showFormattingGuide={activeChapter.number === '04'}
              />}

          <div className="chapter-actions">
            {activeChapterIndex > 0 && (
              <button className="text-button" type="button" onClick={() => goToChapter(activeChapterIndex - 1)}>
                Previous chapter
              </button>
            )}
            {!isAgreement && activeChapterIndex < visibleChapters.length - 1 && (
              <button className="answer-button" type="button" onClick={() => goToChapter(activeChapterIndex + 1)}>
                {activeChapterIndex === 0
                  ? 'Enter hardcore mode'
                  : activeChapterIndex === 1
                    ? 'Continue to the agreement'
                    : 'Continue'}
              </button>
            )}
            {isAgreement && agreementState === 'accepted' && (
              <button className="answer-button" type="button" onClick={() => goToChapter(3)}>
                Continue to the orientation
              </button>
            )}
            {isAgreement && (
              <button className="answer-button" type="button" onClick={() => setIsDialogOpen(true)}>
                {agreementState === 'unanswered' ? 'Answer the agreement' : 'Review your answer'}
              </button>
            )}
          </div>
        </article>

        {isHardcore ? (
          <aside className="figure-presence" aria-label="An unidentified presence">
            <span>Source</span>
            <strong>Unlisted</strong>
            <i aria-hidden="true" />
          </aside>
        ) : (
          <aside className="margin-note">
            <span>{isAgreement
              ? 'Visible mechanism'
              : isBrasklapp
                ? 'Orientation'
                : isSelfCentric
                  ? 'Self-centric META'
                  : 'Introduction'}</span>
            <p>{isAgreement
              ? 'The hand on the wheel is disclosed before the reader chooses.'
              : isBrasklapp
                ? 'Read the operating notes before entering the doctrines.'
                : isSelfCentric
                  ? 'Begin where action and feedback are closest, then widen the frame.'
                  : 'The meeting begins before the agenda exists.'}</p>
          </aside>
        )}
      </main>

      <dialog
        ref={dialogRef}
        className="agreement-dialog"
        onClose={() => setIsDialogOpen(false)}
        onCancel={() => setIsDialogOpen(false)}
        aria-labelledby="dialog-title"
      >
        <form method="dialog">
          <p className="document-code">Permission request / Personal</p>
          <h2 id="dialog-title">Do you want to continue reading, knowing that you are being shaped?</h2>
          <p>This is not a legal document. Both choices work. Your answer is stored only in this browser.</p>
          <div className="dialog-actions">
            <button className="primary-button" type="button" onClick={() => answerAgreement('accepted')}>
              Sign and continue
            </button>
            <button className="secondary-button" type="button" onClick={() => answerAgreement('declined')}>
              Leave the frame
            </button>
          </div>
          <button className="text-button dialog-cancel" type="button" onClick={() => setIsDialogOpen(false)}>
            Return to the document
          </button>
        </form>
      </dialog>
    </div>
  )
}

function App() {
  const basePath = import.meta.env.BASE_URL.replace(/\/$/, '')

  return window.location.pathname === `${basePath}/formatting`
    ? <FormattingLab />
    : <ReaderApp />
}

export default App
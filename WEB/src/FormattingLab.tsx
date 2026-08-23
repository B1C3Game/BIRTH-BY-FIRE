import './App.css'

function FormattingLab() {
  return (
    <main className="format-lab">
      <header className="format-lab-header">
        <div>
          <p className="eyebrow">Internal specimen / Semantic formatting</p>
          <h1>One meaning per treatment.</h1>
          <p>
            Formatting shows what the book is doing to the reading position.
            It does not merely announce importance.
          </p>
        </div>
        <a href={import.meta.env.BASE_URL}>Return to reader</a>
      </header>

      <section className="specimen-row">
        <div className="specimen-key">
          <strong>Dialogue</strong>
          <span>Voice inside the scene</span>
        </div>
        <p className="dialogue">
          "You have acknowledged what you are walking into. The book has a
          frame. It is offering you a frame."
        </p>
      </section>

      <section className="specimen-row">
        <div className="specimen-key">
          <strong>Quotation</strong>
          <span>External carried words</span>
        </div>
        <blockquote className="quotation">
          <p>We are what we repeatedly do.</p>
          <cite>Commonly attributed to Aristotle; wording traced through Will Durant</cite>
        </blockquote>
      </section>

      <section className="specimen-row">
        <div className="specimen-key">
          <strong>POV</strong>
          <span>Reader insertion</span>
        </div>
        <aside className="semantic-block block-pov">
          <span className="block-label">Enter POV</span>
          <p>
            You are mid-contradiction right now. You notice the discomfort first
            and the useful information second.
          </p>
        </aside>
      </section>

      <section className="specimen-row">
        <div className="specimen-key">
          <strong>Mechanism</strong>
          <span>Compressed reframe</span>
        </div>
        <div>
          <p className="block-mechanism">
            <span className="block-label">Mechanism</span>
            AHA is a confidence signal, not a truth detector.
          </p>
          <p className="inline-example">
            This can also remain inside a paragraph: <span className="inline-mechanism">the behavior survives while the reason dies</span>.
          </p>
        </div>
      </section>

      <section className="specimen-row">
        <div className="specimen-key">
          <strong>Encouragement</strong>
          <span>Grounded validation</span>
        </div>
        <div>
          <aside className="semantic-block block-encouragement">
            <span className="block-label">Grounded signal</span>
            <p>You have prepared. You know what can go wrong. Now execution can teach you.</p>
          </aside>
          <p className="inline-example">
            Inline encouragement stays quiet: <span className="inline-encouragement">you can trust the evidence you built yourself</span>.
          </p>
        </div>
      </section>

      <section className="specimen-row">
        <div className="specimen-key">
          <strong>Warning</strong>
          <span>Risk or boundary</span>
        </div>
        <aside className="semantic-block block-warning">
          <span className="block-label">Warning</span>
          <p>The feeling of coherence does not verify the model that produced it.</p>
        </aside>
      </section>

      <section className="specimen-row">
        <div className="specimen-key">
          <strong>THE-GAME</strong>
          <span>Optional symbolic register</span>
        </div>
        <aside className="semantic-block block-game">
          <span className="block-label">Layer 0 / Origin unresolved</span>
          <p>The still point becomes the measure from which every direction is named.</p>
        </aside>
      </section>

      <section className="specimen-row">
        <div className="specimen-key">
          <strong>Document</strong>
          <span>Artifact in the book</span>
        </div>
        <section className="agreement-page specimen-document">
          <p className="document-code">BBF-A03 / VOLUNTARY FRAME</p>
          <h2>Agreement</h2>
          <p>I have understood these conditions.</p>
        </section>
      </section>
    </main>
  )
}

export default FormattingLab
function ReaderFormattingGuide() {
  return (
    <section className="reader-format-guide" aria-label="Visual language examples">
      <p className="guide-kicker">Live visual key</p>

      <div className="guide-example">
        <p className="guide-name"><strong>Scene</strong><span>Where the reading happens</span></p>
        <section className="block-scene guide-scene">
          <span className="block-label">Scene / The room</span>
          <p>The room is already waiting for you.</p>
        </section>
      </div>

      <div className="guide-example">
        <p className="guide-name"><strong>POV</strong><span>Live reader insertion</span></p>
        <aside className="semantic-block block-pov">
          <span className="block-label">Enter POV</span>
          <p>You notice the contradiction before you have decided what it means.</p>
        </aside>
      </div>

      <div className="guide-example">
        <p className="guide-name"><strong>Mechanism</strong><span>Compressed reframe</span></p>
        <p className="block-mechanism">
          <span className="block-label">Mechanism</span>
          AHA is a confidence signal, not a truth detector.
        </p>
      </div>

      <div className="guide-example">
        <p className="guide-name"><strong>Grounded signal</strong><span>Evidence-based encouragement</span></p>
        <aside className="semantic-block block-encouragement">
          <span className="block-label">Grounded signal</span>
          <p>You can trust this evidence because you built it yourself.</p>
        </aside>
      </div>

      <div className="guide-example">
        <p className="guide-name"><strong>Warning</strong><span>Risk or boundary condition</span></p>
        <aside className="semantic-block block-warning">
          <span className="block-label">Warning</span>
          <p>The feeling of coherence does not verify the model that produced it.</p>
        </aside>
      </div>

      <div className="guide-example">
        <p className="guide-name"><strong>Dignity warning</strong><span>Consequence with a route back</span></p>
        <aside className="semantic-block block-dignity-warning">
          <span className="block-label">Dignity warning</span>
          <p>The consequence is real.</p>
          <p>The condition is not your identity. Begin with the next action actually available.</p>
        </aside>
      </div>

      <div className="guide-example">
        <p className="guide-name"><strong>THE-GAME</strong><span>Optional symbolic register</span></p>
        <aside className="semantic-block block-game">
          <span className="block-label">Layer 0 / Origin unresolved</span>
          <p>The still point becomes the measure from which every direction is named.</p>
        </aside>
      </div>

      <div className="guide-example guide-voices">
        <p className="guide-name"><strong>Two kinds of carried voice</strong><span>Scene voice versus sourced words</span></p>
        <p className="dialogue">"This voice belongs to the room you are already in."</p>
        <blockquote className="quotation">
          <p>External words arrive with their source visible.</p>
          <cite>Attributed quotation</cite>
        </blockquote>
      </div>

      <div className="guide-example">
        <p className="guide-name"><strong>Document</strong><span>An artifact inside the book</span></p>
        <section className="agreement-page specimen-document guide-document">
          <p className="document-code">BBF / DOCUMENT</p>
          <h2>Agreement</h2>
          <p>I have understood these conditions.</p>
        </section>
      </div>
    </section>
  )
}

export default ReaderFormattingGuide

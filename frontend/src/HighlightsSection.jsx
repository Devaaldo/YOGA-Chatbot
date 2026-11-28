import { useState } from 'react'
import { RegionScene } from './Scenes.jsx'

export default function HighlightsSection({ t, onAsk }) {
  const items = t.highlights.items
  const [idx, setIdx] = useState(0)
  const item = items[idx]

  const prev = () => setIdx((i) => (i - 1 + items.length) % items.length)
  const next = () => setIdx((i) => (i + 1) % items.length)

  return (
    <section id="sorotan" className="hl-sec" aria-labelledby="hl-title">
      <div className="hl-bg" aria-hidden="true">
        <RegionScene name="Gunungkidul" alt="" className="hl-bg-img" />
      </div>

      <div className="hl-inner">
        <div className="hl-left">
          <p className="sec-kicker">{t.highlights.label}</p>
          <h2 id="hl-title" className="sec-title">
            {t.highlights.titleLines[0]}
            <br />
            {t.highlights.titleLines[1]}
          </h2>
        </div>

        <div className="hl-right">
          <div className="hl-controls">
            <span className="hl-counter" aria-live="polite">
              {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <div className="arrow-pair">
              <button type="button" className="arrow-btn" onClick={prev} aria-label={t.highlights.prev}>
                &larr;
              </button>
              <button type="button" className="arrow-btn" onClick={next} aria-label={t.highlights.next}>
                &rarr;
              </button>
            </div>
          </div>

          <article className="hl-card">
            <div className="hl-thumb">
              <RegionScene
                name={item.regency}
                alt={t.scenes[item.regency]}
                className="hl-thumb-img"
                loading="eager"
              />
            </div>
            <div className="hl-card-body">
              <p className="hl-meta">{item.regency} &middot; {item.tag}</p>
              <h3>{item.title}</h3>
              <p className="hl-summary">{item.summary}</p>
              <button type="button" className="link-cta dark" onClick={() => onAsk(item.question)}>
                {t.highlights.cta} &rarr;
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { RegionScene } from './Scenes.jsx'

const ORDER = ['Sleman', 'Kota Yogyakarta', 'Bantul', 'Gunungkidul', 'Kulon Progo']

export default function Regions({ t, counts, lang, onAsk }) {
  // Start with index 1 active so the middle card opens elevated, mirroring ZUBOX's 01 / [02] / 03 layout.
  const [activeIdx, setActiveIdx] = useState(1)
  const locale = lang === 'id' ? 'id-ID' : 'en-US'

  const prev = () => setActiveIdx((i) => (i - 1 + ORDER.length) % ORDER.length)
  const next = () => setActiveIdx((i) => (i + 1) % ORDER.length)

  // Sliding 3-card window on desktop so all 5 regencies remain reachable via arrows.
  const windowStart = Math.max(0, Math.min(activeIdx - 1, ORDER.length - 3))
  const visible = ORDER.slice(windowStart, windowStart + 3)

  return (
    <section id="kabupaten" className="regions-sec" aria-labelledby="regions-title">
      <div className="regions-inner">
        <div className="regions-head">
          <div className="regions-head-left">
            <p className="sec-kicker">{t.regions.label}</p>
            <h2 id="regions-title" className="sec-title">
              {t.regions.titleLines[0]}
              <br />
              {t.regions.titleLines[1]}
            </h2>
          </div>
          <div className="regions-head-right">
            <p>{t.regions.intro}</p>
            <div className="carousel-controls">
              <div className="reg-dots" role="tablist" aria-label={t.regions.label}>
                {ORDER.map((name, idx) => (
                  <button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    className={`reg-dot${idx === activeIdx ? ' is-active' : ''}`}
                    onClick={() => setActiveIdx(idx)}
                  >
                    {String(idx + 1).padStart(2, '0')}
                  </button>
                ))}
              </div>
              <div className="arrow-pair">
                <button type="button" className="arrow-btn" onClick={prev} aria-label={t.regions.prev}>
                  &larr;
                </button>
                <button type="button" className="arrow-btn" onClick={next} aria-label={t.regions.next}>
                  &rarr;
                </button>
              </div>
            </div>
          </div>
        </div>

        <ul className="reg-strip">
          {ORDER.map((name, idx) => {
            const r = t.regions.items[name]
            const active = idx === activeIdx
            const inDesktopWindow = visible.includes(name)
            return (
              <li
                key={name}
                className={`reg-card${active ? ' is-active' : ''}${inDesktopWindow ? ' in-window' : ''}`}
              >
                {active ? (
                  <div className="reg-card-inner">
                    <div className="reg-vignette" aria-hidden="true">
                      <RegionScene name={name} alt="" className="reg-vignette-img" loading="eager" />
                    </div>
                    <span className="reg-num">{String(idx + 1).padStart(2, '0')}</span>
                    <h3>{name}</h3>
                    <p className="reg-count">
                      {counts[name] != null ? t.regions.count(counts[name].toLocaleString(locale)) : '\u00a0'}
                    </p>
                    <p className="reg-about">{r.about}</p>
                    <button type="button" className="link-cta light" onClick={() => onAsk(r.question)}>
                      {t.regions.ask} &rarr;
                    </button>
                  </div>
                ) : (
                  <button type="button" className="reg-card-idle" onClick={() => setActiveIdx(idx)}>
                    <span className="reg-num">{String(idx + 1).padStart(2, '0')}</span>
                    <span className="reg-idle-name">{name}</span>
                    <span className="reg-idle-count">
                      {counts[name] != null ? t.regions.count(counts[name].toLocaleString(locale)) : '\u00a0'}
                    </span>
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

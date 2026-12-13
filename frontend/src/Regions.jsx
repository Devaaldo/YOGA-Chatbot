import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { EASE, VIEWPORT } from './motion.js'
import { RegionScene } from './Scenes.jsx'

const ORDER = ['Sleman', 'Kota Yogyakarta', 'Bantul', 'Gunungkidul', 'Kulon Progo']

export default function Regions({ t, counts, lang, onAsk }) {
  const [activeIdx, setActiveIdx] = useState(1)
  const [dir, setDir] = useState(1)
  const reduced = useReducedMotion()
  const locale = lang === 'id' ? 'id-ID' : 'en-US'

  const selectIdx = (idx) => {
    if (idx === activeIdx) return
    setDir(idx > activeIdx ? 1 : -1)
    setActiveIdx(idx)
  }
  const prev = () => {
    setDir(-1)
    setActiveIdx((i) => (i - 1 + ORDER.length) % ORDER.length)
  }
  const next = () => {
    setDir(1)
    setActiveIdx((i) => (i + 1) % ORDER.length)
  }

  const name = ORDER[activeIdx]
  const r = t.regions.items[name]

  return (
    <section id="kabupaten" className="regions-sec" aria-labelledby="regions-title">
      <div className="wrap regions-inner">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
        >
          <div className="sec-head-copy">
            <p className="sec-kicker">{t.regions.label}</p>
            <h2 id="regions-title" className="sec-title">
              {t.regions.titleLines[0]} <em>{t.regions.titleLines[1]}</em>
            </h2>
            <p className="sec-lead">{t.regions.intro}</p>
          </div>
          <div className="arrow-pair">
            <button type="button" className="arrow-btn" onClick={prev} aria-label={t.regions.prev}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
            </button>
            <button type="button" className="arrow-btn is-solid" onClick={next} aria-label={t.regions.next}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
            </button>
          </div>
        </motion.div>

        <div className="reg-tabs" role="tablist" aria-label={t.regions.label}>
          {ORDER.map((n, idx) => (
            <button
              key={n}
              type="button"
              role="tab"
              id={`reg-tab-${idx}`}
              aria-selected={idx === activeIdx}
              aria-controls="reg-panel"
              className={`reg-tab${idx === activeIdx ? ' is-active' : ''}`}
              onClick={() => selectIdx(idx)}
            >
              <span className="reg-tab-num">{String(idx + 1).padStart(2, '0')}</span>
              <span className="reg-tab-name">{n}</span>
            </button>
          ))}
        </div>

        <div id="reg-panel" role="tabpanel" aria-labelledby={`reg-tab-${activeIdx}`} className="reg-panel">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={name}
              className="reg-panel-motion drag-grab"
              custom={dir}
              drag={reduced ? false : 'x'}
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.16}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) next()
                else if (info.offset.x > 55) prev()
              }}
              initial={{ opacity: 0, x: dir * 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -20 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <div className="reg-arch-stage">
                <motion.div
                  className="reg-arch"
                  initial={{ rotateY: dir * 28, opacity: 0 }}
                  animate={{ rotateY: 12, opacity: 1 }}
                  transition={{ duration: 0.5, ease: EASE }}
                >
                  <span className="reg-arch-ring" aria-hidden="true" />
                  <div className="reg-arch-frame">
                    <RegionScene name={name} alt={t.scenes[name]} className="reg-arch-img" loading="eager" />
                  </div>
                </motion.div>
              </div>
              <div className="reg-copy">
                <h3>{name}</h3>
                <p className="reg-about">{r.about}</p>
                <p className="reg-count">
                  {counts[name] != null ? t.regions.count(counts[name].toLocaleString(locale)) : ' '}
                </p>
                <motion.button
                  type="button"
                  className="btn btn-kunyit"
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onAsk(r.question)}
                >
                  {t.regions.ask}: {r.question}
                </motion.button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { EASE, VIEWPORT } from './motion.js'
import { ART_PATHS, RegionScene } from './Scenes.jsx'

export default function HighlightsSection({ t, onAsk }) {
  const reduced = useReducedMotion()
  const items = t.highlights.items
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const item = items[idx]
  const behind = [1, 2].map((k) => items[(idx + k) % items.length])

  const go = (i) => {
    if (i === idx) return
    setDir(i > idx ? 1 : -1)
    setIdx(i)
  }
  const prev = () => {
    setDir(-1)
    setIdx((i) => (i - 1 + items.length) % items.length)
  }
  const next = () => {
    setDir(1)
    setIdx((i) => (i + 1) % items.length)
  }

  return (
    <section id="sorotan" className="hl-sec" aria-labelledby="hl-title">
      <div className="wrap hl-inner">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.62, ease: EASE }}
        >
          <div className="sec-head-copy">
            <p className="sec-kicker">{t.highlights.label}</p>
            <h2 id="hl-title" className="sec-title">
              {t.highlights.titleLines[0]} <em>{t.highlights.titleLines[1]}</em>
            </h2>
          </div>
          <div className="sec-head-actions">
            <span className="hl-counter" aria-live="polite">
              {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <div className="arrow-pair">
              <button type="button" className="arrow-btn" onClick={prev} aria-label={t.highlights.prev}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
              </button>
              <button type="button" className="arrow-btn is-solid" onClick={next} aria-label={t.highlights.next}>
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
              </button>
            </div>
          </div>
        </motion.div>

        <div className="hl-body">
          <motion.div
            className="hl-deck drag-grab"
            drag={reduced ? false : 'x'}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.16}
            onDragEnd={(_, info) => {
              if (info.offset.x < -55) next()
              else if (info.offset.x > 55) prev()
            }}
          >
            {behind.slice().reverse().map((b, k) => (
              <img
                key={`${b.regency}-${k}`}
                src={ART_PATHS[b.regency]}
                alt=""
                aria-hidden="true"
                className={`hl-deck-card is-back-${2 - k}`}
                loading="lazy"
              />
            ))}
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={`front-${idx}`}
                className="hl-deck-front"
                custom={dir}
                initial={{ opacity: 0, x: dir * 30, rotateY: dir * 18 }}
                animate={{ opacity: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, x: dir * -24, rotateY: dir * -14 }}
                transition={{ duration: 0.32, ease: EASE }}
              >
                <RegionScene name={item.regency} alt={t.scenes[item.regency]} className="hl-deck-img" loading="eager" />
              </motion.div>
            </AnimatePresence>
          </motion.div>

          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={`body-${idx}`}
              className="hl-copy"
              custom={dir}
              initial={{ opacity: 0, x: dir * 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: dir * -14 }}
              transition={{ duration: 0.24, ease: EASE }}
            >
              <p className="hl-meta">{item.regency} · {item.tag}</p>
              <h3>{item.title}</h3>
              <p className="hl-summary">{item.summary}</p>
              <motion.button
                type="button"
                className="btn btn-kunyit"
                whileTap={{ scale: 0.97 }}
                onClick={() => onAsk(item.question)}
              >
                {t.highlights.cta}
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="hl-tabs" role="tablist" aria-label={t.highlights.label}>
          {items.map((it, i) => (
            <button
              key={it.title}
              type="button"
              role="tab"
              aria-selected={i === idx}
              className={`hl-tab${i === idx ? ' is-active' : ''}`}
              onClick={() => go(i)}
            >
              <span className="hl-tab-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="hl-tab-name">{it.regency}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

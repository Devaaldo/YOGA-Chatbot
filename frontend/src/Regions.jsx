import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { SpotlightSurface } from './InteractiveMotion.jsx'
import { EASE, SPRING, VIEWPORT } from './motion.js'
import { RegionScene } from './Scenes.jsx'

const ORDER = ['Sleman', 'Kota Yogyakarta', 'Bantul', 'Gunungkidul', 'Kulon Progo']

export default function Regions({ t, counts, lang, onAsk }) {
  // Start with index 1 active so the middle card opens elevated, mirroring ZUBOX's 01 / [02] / 03 layout.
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

  const windowStart = Math.max(0, Math.min(activeIdx - 1, ORDER.length - 3))
  const visible = ORDER.slice(windowStart, windowStart + 3)

  return (
    <SpotlightSurface
      as="section"
      id="kabupaten"
      className="regions-sec"
      aria-labelledby="regions-title"
      color="rgba(11, 88, 114, 0.24)"
      size={560}
    >
      <div className="regions-inner">
        <motion.div
          className="regions-head"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, ease: EASE }}
        >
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
                  <motion.button
                    key={name}
                    type="button"
                    role="tab"
                    aria-selected={idx === activeIdx}
                    className={`reg-dot${idx === activeIdx ? ' is-active' : ''}`}
                    whileTap={{ scale: 0.94 }}
                    onClick={() => selectIdx(idx)}
                  >
                    {idx === activeIdx && (
                      <motion.span
                        layoutId="reg-dot-pill"
                        className="reg-dot-bg"
                        transition={SPRING}
                      />
                    )}
                    <span className="reg-dot-label">{String(idx + 1).padStart(2, '0')}</span>
                  </motion.button>
                ))}
              </div>
              <div className="arrow-pair">
                <motion.button
                  type="button"
                  className="arrow-btn"
                  whileTap={{ scale: 0.94 }}
                  onClick={prev}
                  aria-label={t.regions.prev}
                >
                  &larr;
                </motion.button>
                <motion.button
                  type="button"
                  className="arrow-btn"
                  whileTap={{ scale: 0.94 }}
                  onClick={next}
                  aria-label={t.regions.next}
                >
                  &rarr;
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.ul
          className="reg-strip"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, delay: 0.1, ease: EASE }}
        >
          {ORDER.map((name, idx) => {
            const r = t.regions.items[name]
            const active = idx === activeIdx
            const inDesktopWindow = visible.includes(name)
            const posClass = idx < activeIdx ? ' is-left' : idx > activeIdx ? ' is-right' : ''
            return (
              <li
                key={name}
                className={`reg-card${active ? ' is-active' : ''}${inDesktopWindow ? ' in-window' : ''}${posClass}`}
              >
                {active ? (
                  <div className="reg-card-inner">
                    <AnimatePresence mode="wait" custom={dir}>
                      <motion.div
                        key={name}
                        className="reg-card-motion drag-grab"
                        style={{ transformPerspective: 900 }}
                        custom={dir}
                        drag={reduced ? false : 'x'}
                        dragDirectionLock
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.18}
                        onDragEnd={(_, info) => {
                          if (info.offset.x < -55) next()
                          else if (info.offset.x > 55) prev()
                        }}
                        initial={{ opacity: 0, x: dir * 24, rotateY: dir * 16 }}
                        animate={{ opacity: 1, x: 0, rotateY: 0 }}
                        exit={{ opacity: 0, x: dir * -20, rotateY: dir * -12 }}
                        transition={{ duration: 0.28, ease: EASE }}
                      >
                        <motion.div
                          className="reg-vignette"
                          aria-hidden="true"
                          initial={{ scale: 0.78, rotate: dir * 6, opacity: 0 }}
                          animate={{ scale: 1, rotate: 0, opacity: 1 }}
                          exit={{ scale: 0.84, opacity: 0 }}
                          transition={SPRING}
                        >
                          <RegionScene name={name} alt="" className="reg-vignette-img" loading="eager" />
                        </motion.div>
                        <span className="reg-num">{String(idx + 1).padStart(2, '0')}</span>
                        <h3>{name}</h3>
                        <p className="reg-count">
                          {counts[name] != null ? t.regions.count(counts[name].toLocaleString(locale)) : '\u00a0'}
                        </p>
                        <p className="reg-about">{r.about}</p>
                        <motion.button
                          type="button"
                          className="link-cta light"
                          whileHover={{ x: 2 }}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => onAsk(r.question)}
                        >
                          {t.regions.ask} &rarr;
                        </motion.button>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                ) : (
                  <button type="button" className="reg-card-idle" onClick={() => selectIdx(idx)}>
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
        </motion.ul>
      </div>
    </SpotlightSurface>
  )
}

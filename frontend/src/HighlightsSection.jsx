import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { TiltCard } from './InteractiveMotion.jsx'
import { EASE, VIEWPORT } from './motion.js'
import { RegionScene } from './Scenes.jsx'

export default function HighlightsSection({ t, onAsk }) {
  const secRef = useRef(null)
  const reduced = useReducedMotion()
  const items = t.highlights.items
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(1)
  const item = items[idx]

  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [-26, 26])

  const prev = () => {
    setDir(-1)
    setIdx((i) => (i - 1 + items.length) % items.length)
  }
  const next = () => {
    setDir(1)
    setIdx((i) => (i + 1) % items.length)
  }

  return (
    <section ref={secRef} id="sorotan" className="hl-sec" aria-labelledby="hl-title">
      <motion.div
        className="hl-bg"
        aria-hidden="true"
        style={reduced ? undefined : { y: bgY, scale: 1.08 }}
      >
        <RegionScene name="Gunungkidul" alt="" className="hl-bg-img" />
      </motion.div>

      <div className="hl-inner">
        <motion.div
          className="hl-left"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.62, ease: EASE }}
        >
          <p className="sec-kicker">{t.highlights.label}</p>
          <h2 id="hl-title" className="sec-title">
            {t.highlights.titleLines[0]}
            <br />
            {t.highlights.titleLines[1]}
          </h2>
        </motion.div>

        <motion.div
          className="hl-right"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.62, delay: 0.1, ease: EASE }}
        >
          <div className="hl-controls">
            <span className="hl-counter" aria-live="polite">
              {String(idx + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <div className="arrow-pair">
              <motion.button
                type="button"
                className="arrow-btn"
                whileTap={{ scale: 0.94 }}
                onClick={prev}
                aria-label={t.highlights.prev}
              >
                &larr;
              </motion.button>
              <motion.button
                type="button"
                className="arrow-btn"
                whileTap={{ scale: 0.94 }}
                onClick={next}
                aria-label={t.highlights.next}
              >
                &rarr;
              </motion.button>
            </div>
          </div>

          <TiltCard
            as="article"
            maxTilt={4.5}
            glareColor="rgb(34 53 122 / 0.08)"
            className="hl-card drag-grab"
            drag={reduced ? false : 'x'}
            dragDirectionLock
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.18}
            onDragEnd={(_, info) => {
              if (info.offset.x < -55) next()
              else if (info.offset.x > 55) prev()
            }}
          >
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={`thumb-${idx}`}
                className="hl-thumb"
                style={{ transformPerspective: 900 }}
                custom={dir}
                initial={{ opacity: 0, scale: 0.9, x: dir * 20, rotateY: dir * 24 }}
                animate={{ opacity: 1, scale: 1, x: 0, rotateY: 0 }}
                exit={{ opacity: 0, scale: 0.92, x: dir * -16, rotateY: dir * -20 }}
                transition={{ duration: 0.3, ease: EASE }}
              >
                <RegionScene
                  name={item.regency}
                  alt={t.scenes[item.regency]}
                  className="hl-thumb-img"
                  loading="eager"
                />
              </motion.div>
            </AnimatePresence>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={`body-${idx}`}
                className="hl-card-body"
                custom={dir}
                initial={{ opacity: 0, x: dir * 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -14 }}
                transition={{ duration: 0.24, ease: EASE }}
              >
                <p className="hl-meta">{item.regency} &middot; {item.tag}</p>
                <h3>{item.title}</h3>
                <p className="hl-summary">{item.summary}</p>
                <motion.button
                  type="button"
                  className="link-cta dark"
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onAsk(item.question)}
                >
                  {t.highlights.cta} &rarr;
                </motion.button>
              </motion.div>
            </AnimatePresence>
          </TiltCard>
        </motion.div>
      </div>
    </section>
  )
}

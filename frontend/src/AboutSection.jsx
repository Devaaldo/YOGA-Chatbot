import { Suspense, lazy, useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Magnetic } from './InteractiveMotion.jsx'
import { EASE, VIEWPORT } from './motion.js'
import { RegionScene } from './Scenes.jsx'

const JogjaRelief3D = lazy(() => import('./JogjaRelief3D.jsx'))

const AXIS_LANDMARKS = ['Merapi', 'Tugu Pal Putih', 'Kraton', 'Panggung Krapyak', 'Parangkusumo']

export default function AboutSection({ t, total, onOpenChatPage }) {
  const secRef = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [-32, 32])
  const axisProgress = useTransform(scrollYProgress, [0.16, 0.72], [0, 1])

  return (
    <section ref={secRef} id="about" className="about-sec" aria-labelledby="about-title">
      <motion.div
        className="about-bg"
        aria-hidden="true"
        style={reduced ? undefined : { y: bgY, scale: 1.08 }}
      >
        <RegionScene name="Kulon Progo" alt="" className="about-art" />
      </motion.div>
      <div className="about-inner">
        <motion.div
          className="about-left"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <p className="sec-kicker">{t.about.label}</p>
          <h2 id="about-title" className="sec-title">
            {t.about.titleLines[0]}
            <br />
            {t.about.titleLines[1]}
          </h2>
          <Magnetic strength={0.2}>
            <motion.button
              type="button"
              className="link-cta light"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenChatPage}
            >
              {t.about.cta}
            </motion.button>
          </Magnetic>
        </motion.div>

        <div className="about-right">
          <motion.p
            className="about-body"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
          >
            {t.about.body(total)}
          </motion.p>

          <motion.div
            className="about-relief-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.6, delay: 0.18, ease: EASE }}
          >
            <div className="relief-head">
              <span className="relief-title">{t.about.reliefTitle}</span>
              <span className="relief-hint">{t.about.reliefHint}</span>
            </div>
            <Suspense fallback={<div className="relief-skeleton" aria-hidden="true" />}>
              <JogjaRelief3D title={t.about.reliefTitle} scrollProgress={scrollYProgress} />
            </Suspense>
            <div className="relief-axis-bar" aria-label={t.about.label}>
              <div className="relief-axis-track">
                <motion.div
                  className="relief-axis-fill"
                  style={{ scaleX: reduced ? 1 : axisProgress }}
                />
              </div>
              <div className="relief-axis-stops">
                {AXIS_LANDMARKS.map((mark) => (
                  <span key={mark}>{mark}</span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

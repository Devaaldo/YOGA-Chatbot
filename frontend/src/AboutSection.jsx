import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { EASE, VIEWPORT } from './motion.js'
import { RegionScene } from './Scenes.jsx'

export default function AboutSection({ t, total, onOpenChatPage }) {
  const secRef = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [-32, 32])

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
          <motion.button
            type="button"
            className="link-cta light"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenChatPage}
          >
            {t.about.cta} &rarr;
          </motion.button>
        </motion.div>
        <motion.p
          className="about-body"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.65, delay: 0.12, ease: EASE }}
        >
          {t.about.body(total)}
        </motion.p>
      </div>
    </section>
  )
}

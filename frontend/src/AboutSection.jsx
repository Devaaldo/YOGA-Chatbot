import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { Magnetic } from './InteractiveMotion.jsx'
import { EASE, VIEWPORT } from './motion.js'
import { RegionScene } from './Scenes.jsx'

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
              {t.about.cta} &rarr;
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
            className="about-axis"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.55, delay: 0.2, ease: EASE }}
          >
            <svg className="about-axis-svg" viewBox="0 0 24 140" aria-hidden="true">
              <line x1="12" y1="10" x2="12" y2="130" stroke="rgb(255 255 255 / 0.22)" strokeWidth="1.5" />
              <motion.path
                d="M12 10 L12 130"
                stroke="#fff"
                strokeWidth="2.2"
                strokeLinecap="round"
                style={{ pathLength: reduced ? 1 : axisProgress }}
              />
              {AXIS_LANDMARKS.map((mark, idx) => (
                <circle
                  key={mark}
                  cx="12"
                  cy={10 + idx * 30}
                  r="3.2"
                  fill="#142919"
                  stroke="#fff"
                  strokeWidth="1.6"
                />
              ))}
            </svg>
            <ul className="about-axis-labels" aria-label={t.about.label}>
              {AXIS_LANDMARKS.map((mark) => (
                <li key={mark}>{mark}</li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

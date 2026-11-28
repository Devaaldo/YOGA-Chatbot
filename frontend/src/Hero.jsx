import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { REGENCIES, buildTripQuery } from './copy.js'
import { Magnetic } from './InteractiveMotion.jsx'
import { EASE } from './motion.js'
import { HeroScene } from './Scenes.jsx'

export default function Hero({ t, lang, total, onStartChat, onHeroSearch }) {
  const heroRef = useRef(null)
  const reduced = useReducedMotion()
  const [regency, setRegency] = useState('')
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState('')

  const pointerX = useMotionValue(0)
  const bgMouseX = useSpring(pointerX, { stiffness: 120, damping: 24 })

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 110])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.12])
  const copyY = useTransform(scrollYProgress, [0, 0.75], [0, -32])
  const copyOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25])

  const titleWords = t.hero.title.split(' ')

  const handleHeroMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !heroRef.current) return
    const r = heroRef.current.getBoundingClientRect()
    pointerX.set(((e.clientX - r.left) / r.width - 0.5) * -18)
  }

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero"
      aria-label={t.hero.title}
      onPointerMove={handleHeroMove}
      onPointerLeave={() => pointerX.set(0)}
    >
      <motion.div
        className="hero-scene"
        style={reduced ? undefined : { x: bgMouseX, y: bgY, scale: bgScale }}
      >
        <HeroScene alt={t.scenes.hero} />
      </motion.div>

      <motion.div
        className="hero-copy"
        style={reduced ? undefined : { y: copyY, opacity: copyOpacity }}
      >
        <h1 className="hero-title-row">
          {titleWords.map((word, idx) => (
            <span key={`${lang}-${word}-${idx}`} className="hero-title-mask">
              <motion.span
                className="hero-word"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.68, delay: idx * 0.1, ease: EASE }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>
        <motion.div
          className="hero-sub"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.22, ease: EASE }}
        >
          <p>{t.hero.lead(total)}</p>
          <Magnetic strength={0.22}>
            <motion.button
              type="button"
              className="hero-cta"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onStartChat}
            >
              {t.hero.cta} &rarr;
            </motion.button>
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.form
        className="hero-pill-bar"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.3, ease: EASE }}
        onSubmit={(e) => {
          e.preventDefault()
          onHeroSearch(buildTripQuery({ regency, category, budget }, lang))
        }}
      >
        <div className="pill-field">
          <label htmlFor="hp-regency">{t.hero.pillRegency}</label>
          <select id="hp-regency" value={regency} onChange={(e) => setRegency(e.target.value)}>
            <option value="">{t.search.regencyAll}</option>
            {REGENCIES.map((r) => (
              <option key={r} value={r}>{r}</option>
            ))}
          </select>
        </div>
        <div className="pill-field">
          <label htmlFor="hp-category">{t.hero.pillCategory}</label>
          <select id="hp-category" value={category} onChange={(e) => setCategory(e.target.value)}>
            {t.search.categories.map((c) => (
              <option key={c.value || 'all'} value={c.value}>{c.label}</option>
            ))}
          </select>
        </div>
        <div className="pill-field">
          <label htmlFor="hp-budget">{t.hero.pillBudget}</label>
          <select id="hp-budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
            {t.search.budgets.map((b) => (
              <option key={b.value || 'all'} value={b.value}>{b.label}</option>
            ))}
          </select>
        </div>
        <Magnetic strength={0.18}>
          <motion.button
            type="submit"
            className="pill-submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>{t.hero.pillSubmit}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </motion.button>
        </Magnetic>
      </motion.form>
    </section>
  )
}

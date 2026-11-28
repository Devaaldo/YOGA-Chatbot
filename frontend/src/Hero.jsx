import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { REGENCIES, buildTripQuery } from './copy.js'
import { EASE } from './motion.js'
import { HeroScene } from './Scenes.jsx'

export default function Hero({ t, lang, total, onStartChat, onHeroSearch }) {
  const heroRef = useRef(null)
  const reduced = useReducedMotion()
  const [regency, setRegency] = useState('')
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState('')

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const bgY = useTransform(scrollYProgress, [0, 1], [0, 110])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.06, 1.12])

  return (
    <section ref={heroRef} id="hero" className="hero" aria-label={t.hero.title}>
      <motion.div
        className="hero-scene"
        style={reduced ? undefined : { y: bgY, scale: bgScale }}
      >
        <HeroScene alt={t.scenes.hero} />
      </motion.div>

      <div className="hero-copy">
        <div className="hero-title-mask">
          <motion.h1
            initial={{ y: '100%', opacity: 0 }}
            animate={{ y: '0%', opacity: 1 }}
            transition={{ duration: 0.72, ease: EASE }}
          >
            {t.hero.title}
          </motion.h1>
        </div>
        <motion.div
          className="hero-sub"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.16, ease: EASE }}
        >
          <p>{t.hero.lead(total)}</p>
          <motion.button
            type="button"
            className="hero-cta"
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.97 }}
            onClick={onStartChat}
          >
            {t.hero.cta} &rarr;
          </motion.button>
        </motion.div>
      </div>

      <motion.form
        className="hero-pill-bar"
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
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
      </motion.form>
    </section>
  )
}

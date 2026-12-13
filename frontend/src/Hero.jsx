import { useRef, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { REGENCIES, buildTripQuery } from './copy.js'
import { Magnetic } from './InteractiveMotion.jsx'
import { EASE } from './motion.js'
import { HeroScene } from './Scenes.jsx'

export default function Hero({ t, lang, total, onStartChat, onHeroSearch }) {
  const heroRef = useRef(null)
  const reduced = useReducedMotion()
  const [ask, setAsk] = useState('')
  const [regency, setRegency] = useState('')
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState('')

  // Pointer turns the gapura (arched gate) a few degrees; scroll lifts it away.
  const pointerX = useMotionValue(0)
  const gateTurn = useSpring(pointerX, { stiffness: 120, damping: 24 })
  const gateRotateY = useTransform(gateTurn, (v) => -16 + v)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const gateY = useTransform(scrollYProgress, [0, 1], [0, 90])
  const copyY = useTransform(scrollYProgress, [0, 0.75], [0, -32])

  const [firstWord, ...restWords] = t.hero.title.split(' ')

  const handleHeroMove = (e) => {
    if (reduced || e.pointerType !== 'mouse' || !heroRef.current) return
    const r = heroRef.current.getBoundingClientRect()
    pointerX.set(((e.clientX - r.left) / r.width - 0.5) * 14)
  }

  const submit = (e) => {
    e.preventDefault()
    // A typed question wins; otherwise the three pickers build the query (buildTripQuery's `custom` rule).
    onHeroSearch(buildTripQuery({ regency, category, budget, custom: ask }, lang))
  }

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero"
      aria-labelledby="hero-title"
      onPointerMove={handleHeroMove}
      onPointerLeave={() => pointerX.set(0)}
    >
      <div className="wrap hero-grid">
        <motion.div className="hero-copy" style={reduced ? undefined : { y: copyY }}>
          <motion.p
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
          >
            {t.hero.eyebrow(total)}
          </motion.p>
          <h1 id="hero-title" className="hero-title">
            <span className="hero-title-mask">
              <motion.span
                className="hero-word"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.68, ease: EASE }}
              >
                {firstWord}
              </motion.span>
            </span>
            <span className="hero-title-mask">
              <motion.em
                key={lang}
                className="hero-word"
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.68, delay: 0.1, ease: EASE }}
              >
                {restWords.join(' ')}
              </motion.em>
            </span>
          </h1>
          <motion.p
            className="hero-lead"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: EASE }}
          >
            {t.hero.lead(total)}
          </motion.p>

          <motion.form
            className="ask-box"
            role="search"
            aria-label={t.hero.askLabel}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.28, ease: EASE }}
            onSubmit={submit}
          >
            <div className="ask-row">
              <label htmlFor="hero-ask" className="sr-only">{t.hero.askLabel}</label>
              <input
                id="hero-ask"
                type="text"
                value={ask}
                maxLength={300}
                autoComplete="off"
                placeholder={t.hero.askPlaceholder}
                onChange={(e) => setAsk(e.target.value)}
              />
              <motion.button
                type="submit"
                className="ask-send"
                aria-label={t.hero.pillSubmit}
                whileTap={{ scale: 0.95 }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
              </motion.button>
            </div>
            <div className="ask-filters">
              <span className="ask-or">{t.hero.orPick}</span>
              <label className="ask-pick">
                <span className="sr-only">{t.hero.pillRegency}</span>
                <select value={regency} onChange={(e) => setRegency(e.target.value)}>
                  <option value="">{t.hero.pillRegency}</option>
                  {REGENCIES.map((r) => (
                    <option key={r} value={r}>{r}</option>
                  ))}
                </select>
              </label>
              <label className="ask-pick">
                <span className="sr-only">{t.hero.pillCategory}</span>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {t.search.categories.map((c) => (
                    <option key={c.value || 'all'} value={c.value}>{c.value ? c.label : t.hero.pillCategory}</option>
                  ))}
                </select>
              </label>
              <label className="ask-pick">
                <span className="sr-only">{t.hero.pillBudget}</span>
                <select value={budget} onChange={(e) => setBudget(e.target.value)}>
                  {t.search.budgets.map((b) => (
                    <option key={b.value || 'all'} value={b.value}>{b.value ? b.label : t.hero.pillBudget}</option>
                  ))}
                </select>
              </label>
            </div>
          </motion.form>

          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.36, ease: EASE }}
          >
            <Magnetic strength={0.2}>
              <motion.button type="button" className="btn btn-sogan" whileTap={{ scale: 0.97 }} onClick={onStartChat}>
                {t.hero.cta}
              </motion.button>
            </Magnetic>
          </motion.div>
        </motion.div>

        <div className="gate-stage">
          <motion.div
            className="gate"
            style={reduced ? undefined : { rotateY: gateRotateY, rotateX: 4, y: gateY }}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
          >
            <span className="gate-ring gate-ring-far" aria-hidden="true" />
            <span className="gate-ring gate-ring-mid" aria-hidden="true" />
            <div className="gate-frame">
              <HeroScene alt={t.scenes.hero} />
            </div>
            <div className="gate-stat">
              <strong>{(total || 2559).toLocaleString(lang === 'id' ? 'id-ID' : 'en-US')}</strong>
              <span>{t.hero.statLabel}</span>
            </div>
            <span className="gate-chip">{t.hero.axisChip}</span>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

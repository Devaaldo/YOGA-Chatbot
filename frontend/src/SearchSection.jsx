import { useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { REGENCIES, buildTripQuery } from './copy.js'
import { Magnetic } from './InteractiveMotion.jsx'
import { EASE, VIEWPORT } from './motion.js'
import { ART_PATHS } from './Scenes.jsx'

export default function SearchSection({ t, lang, onSearchSubmit }) {
  const secRef = useRef(null)
  const reduced = useReducedMotion()
  const [regency, setRegency] = useState('')
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState('')
  const [duration, setDuration] = useState('places')
  const [custom, setCustom] = useState('')

  const { scrollYProgress } = useScroll({
    target: secRef,
    offset: ['start end', 'end start'],
  })
  const artY = useTransform(scrollYProgress, [0, 1], [-20, 20])

  const s = t.search

  return (
    <section ref={secRef} id="search" className="search-sec" aria-labelledby="search-title">
      <motion.div
        className="search-art-wrap"
        aria-hidden="true"
        style={reduced ? undefined : { y: artY }}
        initial={{ opacity: 0, x: 28 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={VIEWPORT}
        transition={{ duration: 0.8, ease: EASE }}
      >
        <img
          src={ART_PATHS.search}
          alt={t.scenes.search}
          width="1200"
          height="670"
          className="search-art"
          loading="lazy"
          decoding="async"
        />
      </motion.div>

      <div className="search-inner">
        <motion.h2
          id="search-title"
          className="search-title"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.55, ease: EASE }}
        >
          {s.titleLines[0]}
          <br />
          {s.titleLines[1]}
        </motion.h2>

        <form
          className="search-form"
          onSubmit={(e) => {
            e.preventDefault()
            onSearchSubmit(buildTripQuery({ regency, category, budget, duration, custom }, lang))
          }}
        >
          <motion.div
            className="field"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, delay: 0.06, ease: EASE }}
          >
            <label htmlFor="s-regency" className="sr-only">{s.regencyLabel}</label>
            <select id="s-regency" value={regency} onChange={(e) => setRegency(e.target.value)}>
              <option value="">{s.regencyAll}</option>
              {REGENCIES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </motion.div>

          <motion.div
            className="field-row"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, delay: 0.12, ease: EASE }}
          >
            <div className="field">
              <label htmlFor="s-category" className="sr-only">{s.categoryLabel}</label>
              <select id="s-category" value={category} onChange={(e) => setCategory(e.target.value)}>
                {s.categories.map((c) => (
                  <option key={c.value || 'all'} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="s-budget" className="sr-only">{s.budgetLabel}</label>
              <select id="s-budget" value={budget} onChange={(e) => setBudget(e.target.value)}>
                {s.budgets.map((b) => (
                  <option key={b.value || 'all'} value={b.value}>{b.label}</option>
                ))}
              </select>
            </div>
          </motion.div>

          <motion.div
            className="field"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, delay: 0.18, ease: EASE }}
          >
            <label htmlFor="s-duration" className="sr-only">{s.durationLabel}</label>
            <select id="s-duration" value={duration} onChange={(e) => setDuration(e.target.value)}>
              {s.durations.map((d) => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>
          </motion.div>

          <motion.div
            className="field"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.45, delay: 0.24, ease: EASE }}
          >
            <label htmlFor="s-custom" className="sr-only">{s.customLabel}</label>
            <input
              id="s-custom"
              type="text"
              value={custom}
              maxLength={300}
              autoComplete="off"
              placeholder={s.customPlaceholder}
              onChange={(e) => setCustom(e.target.value)}
            />
          </motion.div>

          <Magnetic className="search-submit-slot" strength={0.2}>
            <motion.button
              type="submit"
              className="search-submit"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.45, delay: 0.3, ease: EASE }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {s.submit} &rarr;
            </motion.button>
          </Magnetic>
        </form>
      </div>
    </section>
  )
}

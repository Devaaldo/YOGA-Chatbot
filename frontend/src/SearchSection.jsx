import { useState } from 'react'
import { motion } from 'motion/react'
import { REGENCIES, buildTripQuery } from './copy.js'
import { Magnetic } from './InteractiveMotion.jsx'
import { EASE, VIEWPORT } from './motion.js'
import { ART_PATHS } from './Scenes.jsx'

export default function SearchSection({ t, lang, onSearchSubmit }) {
  const [regency, setRegency] = useState('')
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState('')
  const [duration, setDuration] = useState('places')
  const [custom, setCustom] = useState('')

  const s = t.search
  const query = buildTripQuery({ regency, category, budget, duration, custom }, lang)

  return (
    <section id="search" className="search-sec" aria-labelledby="search-title">
      <div className="wrap search-inner">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div className="sec-head-copy">
            <p className="sec-kicker">{s.kicker}</p>
            <h2 id="search-title" className="sec-title">
              {s.titleLines[0]} <em>{s.titleLines[1]}</em>
            </h2>
          </div>
        </motion.div>

        <motion.form
          className="ticket"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.6, delay: 0.08, ease: EASE }}
          onSubmit={(e) => {
            e.preventDefault()
            onSearchSubmit(query)
          }}
        >
          <div className="ticket-fields">
            <div className="field">
              <label htmlFor="s-regency">{s.regencyLabel}</label>
              <select id="s-regency" value={regency} onChange={(e) => setRegency(e.target.value)}>
                <option value="">{s.regencyAll}</option>
                {REGENCIES.map((r) => (
                  <option key={r} value={r}>{r}</option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="s-category">{s.categoryLabel}</label>
              <select id="s-category" value={category} onChange={(e) => setCategory(e.target.value)}>
                {s.categories.map((c) => (
                  <option key={c.value || 'all'} value={c.value}>{c.label}</option>
                ))}
              </select>
            </div>
            <fieldset className="field">
              <legend>{s.budgetLabel}</legend>
              <div className="toggle-row">
                {s.budgets.map((b) => (
                  <button
                    key={b.value || 'all'}
                    type="button"
                    className={`toggle${budget === b.value ? ' is-on' : ''}`}
                    aria-pressed={budget === b.value}
                    onClick={() => setBudget(b.value)}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="field">
              <label htmlFor="s-duration">{s.durationLabel}</label>
              <select id="s-duration" value={duration} onChange={(e) => setDuration(e.target.value)}>
                {s.durations.map((d) => (
                  <option key={d.value} value={d.value}>{d.label}</option>
                ))}
              </select>
            </div>
            <div className="field is-wide">
              <label htmlFor="s-custom">{s.customLabel}</label>
              <input
                id="s-custom"
                type="text"
                value={custom}
                maxLength={300}
                autoComplete="off"
                placeholder={s.customPlaceholder}
                onChange={(e) => setCustom(e.target.value)}
              />
            </div>
          </div>

          <div className="ticket-stub">
            <img
              src={ART_PATHS.search}
              alt={t.scenes.search}
              width="1200"
              height="670"
              className="ticket-art"
              loading="lazy"
              decoding="async"
            />
            <div className="ticket-preview">
              <span>{s.previewLabel}</span>
              <output htmlFor="s-regency s-category s-duration s-custom">{query}</output>
            </div>
            <Magnetic className="ticket-submit-slot" strength={0.14}>
              <motion.button type="submit" className="btn btn-sogan ticket-submit" whileTap={{ scale: 0.98 }}>
                {s.submit}
              </motion.button>
            </Magnetic>
          </div>
        </motion.form>
      </div>
    </section>
  )
}

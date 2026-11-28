import { useState } from 'react'
import { ART_PATHS } from './Scenes.jsx'

const REGENCIES = ['Sleman', 'Kota Yogyakarta', 'Bantul', 'Gunungkidul', 'Kulon Progo']

function buildQuery({ regency, category, budget, duration, custom }, lang) {
  if (custom.trim()) return custom.trim()
  if (lang === 'en') {
    const area = regency ? `in ${regency}` : 'in Yogyakarta'
    if (duration !== 'places') {
      const cat = category ? ` ${category}` : ''
      return `${duration}${cat} ${area}`
    }
    const parts = [budget, category || 'places', area].filter(Boolean)
    return parts.join(' ')
  }
  const area = regency ? `di ${regency}` : 'di Yogyakarta'
  if (duration !== 'places') {
    const cat = category ? ` ${category}` : ' wisata'
    const bud = budget ? ` ${budget}` : ''
    return `Rencana ${duration}${cat}${bud} ${area}`
  }
  const head = category ? category[0].toUpperCase() + category.slice(1) : 'Wisata'
  const bud = budget ? ` ${budget}` : ''
  return `${head}${bud} ${area}`
}

export default function SearchSection({ t, lang, onSearchSubmit }) {
  const [regency, setRegency] = useState('')
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState('')
  const [duration, setDuration] = useState('places')
  const [custom, setCustom] = useState('')

  const s = t.search

  return (
    <section id="search" className="search-sec" aria-labelledby="search-title">
      <div className="search-art-wrap" aria-hidden="true">
        <img
          src={ART_PATHS.search}
          alt={t.scenes.search}
          width="1200"
          height="670"
          className="search-art"
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="search-inner">
        <h2 id="search-title" className="search-title">
          {s.titleLines[0]}
          <br />
          {s.titleLines[1]}
        </h2>

        <form
          className="search-form"
          onSubmit={(e) => {
            e.preventDefault()
            const q = buildQuery({ regency, category, budget, duration, custom }, lang)
            onSearchSubmit(q)
          }}
        >
          <div className="field">
            <label htmlFor="s-regency" className="sr-only">{s.regencyLabel}</label>
            <select id="s-regency" value={regency} onChange={(e) => setRegency(e.target.value)}>
              <option value="">{s.regencyAll}</option>
              {REGENCIES.map((r) => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div className="field-row">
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
          </div>

          <div className="field">
            <label htmlFor="s-duration" className="sr-only">{s.durationLabel}</label>
            <select id="s-duration" value={duration} onChange={(e) => setDuration(e.target.value)}>
              {s.durations.map((d) => (
                <option key={d.value} value={d.value}>{d.label}</option>
              ))}
            </select>
          </div>

          <div className="field">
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
          </div>

          <button type="submit" className="search-submit">
            {s.submit} &rarr;
          </button>
        </form>
      </div>
    </section>
  )
}

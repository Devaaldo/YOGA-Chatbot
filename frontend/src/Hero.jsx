import { useEffect, useRef, useState } from 'react'
import { REGENCIES, buildTripQuery } from './copy.js'
import { HeroScene } from './Scenes.jsx'

export default function Hero({ t, lang, total, onStartChat, onHeroSearch }) {
  const sceneRef = useRef(null)
  const [regency, setRegency] = useState('')
  const [category, setCategory] = useState('')
  const [budget, setBudget] = useState('')

  // Gentle scroll parallax matching the ZUBOX hero backdrop drift.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const art = sceneRef.current?.querySelector('.hero-art')
    if (!art) return
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = Math.max(0, Math.min(window.scrollY, window.innerHeight))
        art.style.transform = `translate3d(0, ${y * 0.22}px, 0) scale(1.06)`
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <section id="hero" className="hero" aria-label={t.hero.title}>
      <div className="hero-scene" ref={sceneRef}>
        <HeroScene alt={t.scenes.hero} />
      </div>
      <div className="hero-copy">
        <h1>{t.hero.title}</h1>
        <div className="hero-sub">
          <p>{t.hero.lead(total)}</p>
          <button type="button" className="hero-cta" onClick={onStartChat}>
            {t.hero.cta} &rarr;
          </button>
        </div>
      </div>

      <form
        className="hero-pill-bar"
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
        <button type="submit" className="pill-submit">
          <span>{t.hero.pillSubmit}</span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
        </button>
      </form>
    </section>
  )
}

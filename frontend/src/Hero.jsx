import { useEffect, useRef, useState } from 'react'
import { HeroScene } from './Scenes.jsx'

export default function Hero({ t, total, onAsk, onToggleLang }) {
  const sceneRef = useRef(null)
  const [draft, setDraft] = useState('')

  // Parallax: each layer drifts by its data-depth while the hero scrolls away.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const layers = [...sceneRef.current.querySelectorAll('[data-depth]')]
    let frame = 0
    const onScroll = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight)
        layers.forEach((l) => (l.style.transform = `translateY(${y * Number(l.dataset.depth) * 0.35}px)`))
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <header className="hero">
      <div className="hero-scene" ref={sceneRef}><HeroScene /></div>
      <nav className="hero-nav">
        <span className="wordmark">YOGA</span>
        <div className="hero-links">
          <a href="#tanya">{t.nav.ask}</a>
          <a href="#kabupaten">{t.nav.regions}</a>
          <button className="lang" onClick={onToggleLang}>{t.langSwitch}</button>
        </div>
      </nav>
      <div className="hero-copy">
        <h1>{t.hero.title}</h1>
        <p>{t.hero.lead(total)}</p>
        <form
          className="hero-ask"
          onSubmit={(e) => {
            e.preventDefault()
            if (draft.trim()) onAsk(draft)
            setDraft('')
          }}
        >
          <label htmlFor="hero-ask" className="sr-only">{t.placeholder}</label>
          <input id="hero-ask" value={draft} maxLength={500} autoComplete="off" placeholder={t.hero.placeholder}
            onChange={(e) => setDraft(e.target.value)} />
          <button type="submit" disabled={!draft.trim()}>{t.hero.submit}</button>
        </form>
      </div>
    </header>
  )
}

import { useEffect, useRef } from 'react'
import { HeroScene } from './Scenes.jsx'

export default function Hero({ t, total, onStartChat }) {
  const sceneRef = useRef(null)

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
    </section>
  )
}

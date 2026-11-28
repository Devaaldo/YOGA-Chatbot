import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'motion/react'
import { EASE } from './motion.js'

export default function TopNav({ t, onToggleLang, onOpenChatPage, onScrollTo }) {
  const [tone, setTone] = useState('top') // 'top' | 'dark' | 'light'
  const [menuOpen, setMenuOpen] = useState(false)
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const isOver = (el, navH) => {
      if (!el) return false
      const r = el.getBoundingClientRect()
      return r.top <= navH && r.bottom > 10
    }
    const updateTone = () => {
      const y = window.scrollY
      const navH = 68
      const pop = document.getElementById('populer')
      const search = document.getElementById('search')
      const foot = document.querySelector('.foot')
      if (isOver(pop, navH) || isOver(search, navH) || isOver(foot, navH)) {
        setTone('light')
      } else if (y > 40) {
        setTone('dark')
      } else {
        setTone('top')
      }
    }
    updateTone()
    window.addEventListener('scroll', updateTone, { passive: true })
    window.addEventListener('resize', updateTone, { passive: true })
    return () => {
      window.removeEventListener('scroll', updateTone)
      window.removeEventListener('resize', updateTone)
    }
  }, [])

  const jump = (id) => {
    setMenuOpen(false)
    onScrollTo(id)
  }

  return (
    <header className={`topnav is-${tone}`}>
      <motion.div className="scroll-progress" style={{ scaleX }} aria-hidden="true" />
      <div className="topnav-inner">
        <div className="topnav-left">
          <a
            href="#hero"
            className="topnav-brand"
            onClick={(e) => {
              e.preventDefault()
              jump('hero')
            }}
          >
            YOGA
          </a>
          <nav className="topnav-links" aria-label={t.nav.discover}>
            <a href="#hero" onClick={(e) => { e.preventDefault(); jump('hero') }}>{t.nav.discover}</a>
            <a href="#populer" onClick={(e) => { e.preventDefault(); jump('populer') }}>{t.nav.popular}</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); jump('about') }}>{t.nav.about}</a>
            <a href="#kabupaten" onClick={(e) => { e.preventDefault(); jump('kabupaten') }}>{t.nav.regencies}</a>
            <a href="#sorotan" onClick={(e) => { e.preventDefault(); jump('sorotan') }}>{t.nav.highlights}</a>
            <button type="button" className="topnav-link-btn" onClick={() => { setMenuOpen(false); onOpenChatPage() }}>
              {t.nav.chatPage}
            </button>
          </nav>
        </div>

        <div className="topnav-right">
          <button
            type="button"
            className="topnav-icon"
            aria-label={t.nav.searchLabel}
            onClick={() => jump('search')}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </button>
          <button type="button" className="topnav-lang" onClick={onToggleLang}>
            {t.langSwitch}
          </button>
          <button
            type="button"
            className="topnav-menu-btn"
            aria-expanded={menuOpen}
            aria-label={t.nav.menuLabel}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {menuOpen ? <path d="M18 6 6 18M6 6l12 12" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="topnav-drawer"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: EASE }}
          >
            <a href="#hero" onClick={(e) => { e.preventDefault(); jump('hero') }}>{t.nav.discover}</a>
            <a href="#populer" onClick={(e) => { e.preventDefault(); jump('populer') }}>{t.nav.popular}</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); jump('about') }}>{t.nav.about}</a>
            <a href="#kabupaten" onClick={(e) => { e.preventDefault(); jump('kabupaten') }}>{t.nav.regencies}</a>
            <a href="#sorotan" onClick={(e) => { e.preventDefault(); jump('sorotan') }}>{t.nav.highlights}</a>
            <button type="button" onClick={() => { setMenuOpen(false); onOpenChatPage() }}>{t.nav.chatPage}</button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

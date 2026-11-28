import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { REGENCIES } from './copy.js'
import { CountUp, EASE, VIEWPORT } from './motion.js'

function formatWibTime(locale) {
  try {
    return new Intl.DateTimeFormat(locale, {
      timeZone: 'Asia/Jakarta',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
  } catch {
    return 'WIB'
  }
}

export default function Footer({
  t,
  lang,
  server,
  total,
  counts,
  onOpenChatPage,
  onStartChat,
  onScrollTo,
  onAsk,
  onToggleLang,
}) {
  const locale = lang === 'id' ? 'id-ID' : 'en-US'
  const [wibTime, setWibTime] = useState(() => formatWibTime(locale))

  useEffect(() => {
    setWibTime(formatWibTime(locale))
    const timer = setInterval(() => setWibTime(formatWibTime(locale)), 30000)
    return () => clearInterval(timer)
  }, [locale])

  const statItems = [
    { value: total || 2559, label: t.stats.places },
    { value: 5, label: t.stats.regencies },
    { value: 12, label: t.stats.intents },
    { value: 2, label: t.stats.languages },
  ]

  const exploreItems = [
    { id: 'hero', label: t.nav.discover },
    { id: 'populer', label: t.nav.popular },
    { id: 'about', label: t.nav.about },
    { id: 'kabupaten', label: t.nav.regencies },
    { id: 'sorotan', label: t.nav.highlights },
    { id: 'search', label: t.nav.searchLabel },
  ]

  const popularCategories = t.popular.categories.slice(0, 4)

  return (
    <footer className="foot">
      <div className="foot-shell">
        <div className="foot-top">
          <motion.div
            className="foot-cta"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.5, ease: EASE }}
          >
            <h2 className="foot-cta-title">{t.footer.ctaTitle}</h2>
            <p className="foot-cta-lead">{t.footer.ctaLead(total)}</p>
            <div className="foot-cta-actions">
              <button type="button" className="foot-btn-primary" onClick={onOpenChatPage}>
                <span>{t.footer.ctaMap}</span>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              <button type="button" className="foot-btn-ghost" onClick={onStartChat}>
                {t.footer.ctaQuick}
              </button>
            </div>
          </motion.div>

          <div className="foot-stats" aria-label={t.stats.places}>
            {statItems.map((st, idx) => (
              <motion.div
                key={st.label}
                className="foot-stat"
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
              >
                <strong>
                  <CountUp value={st.value} locale={locale} />
                </strong>
                <span>{st.label}</span>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="foot-grid">
          <div className="foot-brand-col">
            <div className="foot-brand-head">
              <span className="foot-brand">YOGA</span>
              <span className="foot-tagline">{t.tagline}</span>
            </div>

            <div className="foot-clock-box">
              <span className="foot-clock-label">{t.footer.localTimeLabel}</span>
              <strong className="foot-clock-val">{wibTime}</strong>
              <span className="foot-coords">{t.footer.axisCoords}</span>
            </div>

            <div className="foot-server">
              <span
                className={`foot-status-dot ${server === 'up' ? 'is-up' : server === 'down' ? 'is-down' : ''}`}
                aria-hidden="true"
              />
              <span>{t.server[server]}</span>
            </div>
          </div>

          <div className="foot-col">
            <h3 className="foot-col-title">{t.footer.colExplore}</h3>
            <ul className="foot-list">
              {exploreItems.map((item) => (
                <li key={item.id}>
                  <button type="button" className="foot-nav-btn" onClick={() => onScrollTo(item.id)}>
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="foot-col">
            <h3 className="foot-col-title">{t.footer.colRegencies}</h3>
            <ul className="foot-list">
              {REGENCIES.map((regency) => (
                <li key={regency}>
                  <button
                    type="button"
                    className="foot-nav-btn foot-reg-btn"
                    onClick={() => onAsk(t.regions.items[regency].question)}
                  >
                    <span>{regency}</span>
                    <span className="foot-reg-meta">
                      {counts[regency] != null && (
                        <span className="foot-count">{counts[regency].toLocaleString(locale)}</span>
                      )}
                      <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="foot-col">
            <h3 className="foot-col-title">{t.footer.colCategories}</h3>
            <ul className="foot-list">
              {popularCategories.map((cat) => (
                <li key={cat.id}>
                  <button type="button" className="foot-nav-btn" onClick={() => onAsk(cat.query)}>
                    {cat.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="foot-col-divider" />
            <h3 className="foot-col-title foot-col-sub">{t.footer.colAccess}</h3>
            <ul className="foot-list">
              <li>
                <button type="button" className="foot-nav-btn" onClick={onOpenChatPage}>
                  {t.nav.chatPage}
                </button>
              </li>
              <li>
                <button type="button" className="foot-nav-btn" onClick={onToggleLang}>
                  {t.langSwitch}
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="foot-wordmark-wrap" aria-hidden="true">
          <motion.div
            className="foot-wordmark"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT}
            transition={{ duration: 0.65, ease: EASE }}
          >
            {t.footer.wordmark}
          </motion.div>
        </div>

        <div className="foot-bottom">
          <div className="foot-attrib">
            <p>{t.footer.data}</p>
            <p>{t.footer.art}</p>
          </div>

          <div className="foot-utility">
            <a
              href="https://github.com/Devaaldo/YOGA-Chatbot"
              target="_blank"
              rel="noreferrer"
              className="foot-util-link"
            >
              {t.footer.code}
            </a>
            <button
              type="button"
              className="foot-util-link foot-top-btn"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <span>{t.footer.backToTop}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 19V5M6 11l6-6 6 6" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}

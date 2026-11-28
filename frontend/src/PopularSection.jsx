import { motion } from 'motion/react'
import { fmtDec, priceLabel } from './copy.js'
import { Magnetic, TiltCard } from './InteractiveMotion.jsx'
import { EASE, SPRING, VIEWPORT } from './motion.js'
import { ART_PATHS } from './Scenes.jsx'

function CategoryIcon({ id }) {
  switch (id) {
    case 'beach':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M2 18c2-1.5 4-1.5 6 0s4 1.5 6 0 4-1.5 6 0" />
          <path d="M12 14V6" />
          <path d="M12 6c2-2 5-2 7 0-2 .5-4.5.5-7 0Z" />
          <path d="M12 6c-2-2-5-2-7 0 2 .5 4.5.5 7 0Z" />
        </svg>
      )
    case 'temple':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 3 9 7h6l-3-4Z" />
          <path d="M7 11h10l-1-4H8l-1 4Z" />
          <path d="M5 15h14l-1-4H6l-1 4Z" />
          <path d="M4 20h16v-5H4v5Z" />
        </svg>
      )
    case 'nature':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M17 4C10 4 6 9 6 15c0 2 .5 3.5 1.5 4.5C14 19 19 14 19 7c0-1-.5-2-2-3Z" />
          <path d="M6 20c2-4 5-7 9-10" />
        </svg>
      )
    case 'museum':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 10h18L12 4 3 10Z" />
          <path d="M6 10v8M10 10v8M14 10v8M18 10v8M3 20h18" />
        </svg>
      )
    case 'hills':
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m3 19 6-9 4 5 3-4 5 8H3Z" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 11h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-2Z" />
          <path d="M7 7c0-1 1-2 1-3M12 7c0-1 1-2 1-3M17 7c0-1 1-2 1-3" />
        </svg>
      )
  }
}

export default function PopularSection({ t, lang, server, places, onSelectPopular, onAskCategory, onOpenChatPage }) {
  const locale = lang === 'id' ? 'id-ID' : 'en-US'

  return (
    <section id="populer" className="pop-sec" aria-labelledby="pop-title">
      <div className="pop-inner">
        <motion.div
          className="pop-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div>
            <h2 id="pop-title">{t.popular.title}</h2>
            <p className="pop-lead">{t.popular.lead}</p>
          </div>
          <Magnetic strength={0.2}>
            <motion.button
              type="button"
              className="link-cta dark"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onOpenChatPage}
            >
              {t.popular.viewAll} &rarr;
            </motion.button>
          </Magnetic>
        </motion.div>

        {places.length === 0 ? (
          <p className="pop-status" role="status">{t.server[server]}</p>
        ) : (
          <div className="pop-grid">
            {places.map((p, idx) => (
              <TiltCard
                as="button"
                key={p.id}
                type="button"
                className="pop-card"
                maxTilt={7}
                initial={{ opacity: 0, y: 28, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.52, delay: idx * 0.08, ease: EASE }}
                whileHover={{ y: -6, transition: SPRING }}
                whileTap={{ scale: 0.99 }}
                onClick={() => onSelectPopular(p)}
              >
                <span className="pop-card-media">
                  <img
                    src={ART_PATHS[p.regency] || ART_PATHS.hero}
                    alt={p.name}
                    width="1200"
                    height="670"
                    loading="lazy"
                    decoding="async"
                    className="pop-card-img"
                  />
                </span>
                <span className="pop-rating">
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.9L12 3Z" />
                  </svg>
                  <span>{fmtDec(p.rating, locale)}</span>
                </span>
                <span className="pop-card-foot">
                  <span className="pop-meta">
                    <span className="pop-name">{p.name}</span>
                    <span className="pop-loc">{p.tag} &middot; {p.regency}</span>
                  </span>
                  <span className="pop-price">{priceLabel(p, t)}</span>
                </span>
              </TiltCard>
            ))}
          </div>
        )}

        <ul className="cat-strip" aria-label={t.search.categoryLabel}>
          {t.popular.categories.map((cat, idx) => (
            <motion.li
              key={cat.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT}
              transition={{ duration: 0.42, delay: 0.18 + idx * 0.045, ease: EASE }}
            >
              <motion.button
                type="button"
                className="cat-chip"
                whileHover={{ y: -3, scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
                transition={SPRING}
                onClick={() => onAskCategory(cat.query)}
              >
                <span className="cat-icon">
                  <CategoryIcon id={cat.id} />
                </span>
                <span>{cat.label}</span>
              </motion.button>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}

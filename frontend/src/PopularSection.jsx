import { useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { priceLabel } from './copy.js'
import { Magnetic } from './InteractiveMotion.jsx'
import { EASE, SPRING, VIEWPORT } from './motion.js'
import { ART_PATHS, KawungBand } from './Scenes.jsx'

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
  const reduced = useReducedMotion()
  const [active, setActive] = useState(1)
  const count = places.length
  const current = count ? Math.min(active, count - 1) : 0
  const focus = places[current]

  const prev = () => setActive((i) => (Math.min(i, count - 1) - 1 + count) % count)
  const next = () => setActive((i) => (Math.min(i, count - 1) + 1) % count)

  return (
    <section id="populer" className="pop-sec" aria-labelledby="pop-title">
      <KawungBand height={56} />
      <div className="wrap pop-inner">
        <motion.div
          className="sec-head"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT}
          transition={{ duration: 0.55, ease: EASE }}
        >
          <div className="sec-head-copy">
            <p className="sec-kicker">{t.popular.kicker}</p>
            <h2 id="pop-title" className="sec-title">{t.popular.title}</h2>
            <p className="sec-lead">{t.popular.lead}</p>
          </div>
          <div className="sec-head-actions">
            <button type="button" className="text-link" onClick={onOpenChatPage}>
              {t.popular.viewAll}
            </button>
            {count > 1 && (
              <div className="arrow-pair">
                <button type="button" className="arrow-btn" onClick={prev} aria-label={t.popular.prev}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 6-6 6 6 6" /></svg>
                </button>
                <button type="button" className="arrow-btn is-solid" onClick={next} aria-label={t.popular.next}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
                </button>
              </div>
            )}
          </div>
        </motion.div>

        {count === 0 ? (
          <p className="pop-status" role="status">{t.server[server]}</p>
        ) : (
          <>
            <motion.div
              className="coverflow drag-grab"
              drag={reduced ? false : 'x'}
              dragDirectionLock
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.12}
              onDragEnd={(_, info) => {
                if (info.offset.x < -55) next()
                else if (info.offset.x > 55) prev()
              }}
            >
              <div className="coverflow-axis">
                {places.map((p, idx) => {
                  const offset = idx - current
                  const dist = Math.abs(offset)
                  const isActive = offset === 0
                  return (
                    <button
                      key={p.id}
                      type="button"
                      className={`cf-card${isActive ? ' is-active' : ''}`}
                      aria-current={isActive ? 'true' : undefined}
                      aria-label={isActive ? `${p.name}, ${t.popular.openOnMap}` : p.name}
                      style={{
                        transform: `translateX(calc(var(--cf-step) * ${offset})) translateZ(${-dist * 170}px) rotateY(${-offset * 32}deg)`,
                        zIndex: 10 - dist,
                        opacity: dist > 2 ? 0 : 1,
                      }}
                      onClick={() => (isActive ? onSelectPopular(p) : setActive(idx))}
                    >
                      <img
                        src={ART_PATHS[p.regency] || ART_PATHS.hero}
                        alt=""
                        width="1200"
                        height="670"
                        loading="lazy"
                        decoding="async"
                        className="cf-img"
                      />
                      <span className="cf-title">
                        <span className="cf-rank">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="cf-name">{p.name}</span>
                      </span>
                      <span className="cf-kind">{t.placeIn(p.tag, p.regency)}</span>
                    </button>
                  )
                })}
              </div>
            </motion.div>

            {focus && (
              <div className="cf-detail" aria-live="polite">
                <span className="cf-detail-name">{focus.name}</span>
                <span className="cf-detail-fact">{priceLabel(focus, t)}</span>
                <span className="cf-detail-fact is-soft">
                  {focus.hasRating ? t.ratingOf(focus.rating, focus.votes || 0) : t.noRating}
                </span>
                <Magnetic strength={0.18}>
                  <motion.button
                    type="button"
                    className="btn btn-nila"
                    whileTap={{ scale: 0.97 }}
                    onClick={() => onSelectPopular(focus)}
                  >
                    {t.popular.openOnMap}
                  </motion.button>
                </Magnetic>
              </div>
            )}
          </>
        )}

        <div className="cat-row">
          <span className="cat-row-label" id="cat-label">{t.popular.askByCategory}</span>
          <ul className="cat-strip" aria-labelledby="cat-label">
            {t.popular.categories.map((cat, idx) => (
              <motion.li
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={VIEWPORT}
                transition={{ duration: 0.4, delay: 0.1 + idx * 0.04, ease: EASE }}
              >
                <motion.button
                  type="button"
                  className="cat-chip"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={SPRING}
                  onClick={() => onAskCategory(cat.query)}
                >
                  <span className="cat-icon"><CategoryIcon id={cat.id} /></span>
                  <span>{cat.label}</span>
                </motion.button>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

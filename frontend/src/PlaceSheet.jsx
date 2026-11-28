import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import { fmtDec, priceLabel, rupiah } from './copy.js'
import { SPRING } from './motion.js'
import { ART_PATHS } from './Scenes.jsx'

export default function PlaceSheet({ place, lang = 'id', t, onClose }) {
  const closeRef = useRef(null)
  const locale = lang === 'id' ? 'id-ID' : 'en-US'

  useEffect(() => {
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [place.id, onClose])

  const d = t.detail
  const weekend = place.hasPrice && place.priceWeekend != null && place.priceWeekend !== place.priceWeekday
  const rows = [
    [d.weekday, priceLabel(place, t)],
    weekend && [d.weekend, place.priceWeekend === 0 ? t.free : rupiah(place.priceWeekend)],
    [d.rating, place.hasRating ? t.ratingOf(place.rating, place.votes || 0) : t.noRating],
    place.address && [d.address, place.address],
    place.phone && [d.phone, <a href={`tel:${place.phone}`}>{place.phone}</a>],
    place.website && [d.website, <a href={place.website} target="_blank" rel="noreferrer">{place.website.replace(/^https?:\/\//, '')}</a>],
  ].filter(Boolean)

  return (
    <motion.section
      className="sheet"
      role="dialog"
      aria-modal="false"
      aria-labelledby="sheet-title"
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 20, scale: 0.98 }}
      transition={SPRING}
    >
      <div className="sheet-banner">
        <img
          src={ART_PATHS[place.regency] || ART_PATHS.hero}
          alt=""
          className="sheet-banner-img"
        />
        {place.hasRating && (
          <span className="sheet-rating-pill">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.8 1-6.1L3.2 9.4l6.1-.9L12 3Z" />
            </svg>
            <span>{fmtDec(place.rating, locale)}</span>
          </span>
        )}
        <button ref={closeRef} type="button" className="sheet-close" onClick={onClose} aria-label={d.close}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>
        <div className="sheet-banner-title">
          <h2 id="sheet-title">{place.name}</h2>
          <p className="sheet-kind">{t.placeIn(place.tag, place.regency)}</p>
        </div>
      </div>

      <div className="sheet-body">
        <p className="sheet-desc">{place.description || d.noDescription}</p>
        <dl className="sheet-facts">
          {rows.map(([k, v]) => (
            <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
          ))}
        </dl>
        {place.lat && place.lng ? (
          <a
            className="sheet-maps-btn"
            href={`https://www.google.com/maps/search/?api=1&query=${place.lat},${place.lng}`}
            target="_blank"
            rel="noreferrer"
          >
            {d.maps} &rarr;
          </a>
        ) : null}
      </div>
    </motion.section>
  )
}

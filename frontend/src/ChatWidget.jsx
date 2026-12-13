import { useEffect, useRef } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import ChatFeed from './ChatFeed.jsx'
import { priceLabel, rupiah } from './copy.js'
import { Magnetic } from './InteractiveMotion.jsx'
import { EASE, SPRING } from './motion.js'
import { KawungMark } from './Scenes.jsx'

export default function ChatWidget({
  open,
  onOpen,
  onClose,
  onOpenFullPage,
  t,
  lang,
  server,
  ready,
  total,
  messages,
  pending,
  selected,
  onSelect,
  onClearSelect,
  onSend,
  draft,
  onDraftChange,
}) {
  const logRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (open) {
      logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
    }
  }, [open, messages, pending, selected])

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true })
  }, [open])

  return (
    <AnimatePresence mode="wait">
      {!open ? (
        <Magnetic key="fab" className="chat-fab-slot" strength={0.2}>
          <motion.button
            type="button"
            className="chat-fab"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 10 }}
            transition={{ duration: 0.2, ease: EASE }}
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={onOpen}
            aria-label={t.chat.launcher}
          >
            <span className="fab-mark">
              <KawungMark size={40} ground="#d9961a" petal="#5a3214" eye="#d9961a" />
              <span className={`fab-status is-${server}`} aria-hidden="true" />
            </span>
            <span>{t.chat.launcher}</span>
            {messages.length > 0 && <span className="fab-count">{messages.length}</span>}
          </motion.button>
        </Magnetic>
      ) : (
        <motion.aside
          key="dock"
          className="chat-dock"
          aria-label={t.chat.launcher}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 16 }}
          transition={SPRING}
        >
          <header className="chat-dock-head">
            <KawungMark size={30} ground="#fffdf7" />
            <div className="chat-dock-title">
              <span className="chat-dock-name">YOGA</span>
              <span className="chat-dock-state">
                {ready ? t.chat.ready(total) : t.server[server]}
              </span>
            </div>
            <div className="chat-dock-actions">
              <button type="button" className="dock-map-btn" onClick={onOpenFullPage}>
                {t.chat.openFullPage}
              </button>
              <button
                type="button"
                className="dock-close-btn"
                onClick={onClose}
                aria-label={t.chat.minimize}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
          </header>

          <AnimatePresence mode="wait">
            {selected ? (
              <motion.div
                key={`detail-${selected.id}`}
                className="dock-detail"
                initial={{ opacity: 0, x: 18 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                transition={{ duration: 0.22, ease: EASE }}
              >
                <div className="dock-detail-top">
                  <div>
                    <h3>{selected.name}</h3>
                    <p>{t.placeIn(selected.tag, selected.regency)}</p>
                  </div>
                  <button type="button" className="icon-btn" onClick={onClearSelect} aria-label={t.detail.close}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
                  </button>
                </div>
                <p className="dock-detail-desc">{selected.description || t.detail.noDescription}</p>
                <dl className="sheet-facts">
                  <div><dt>{t.detail.weekday}</dt><dd>{priceLabel(selected, t)}</dd></div>
                  {selected.hasPrice && selected.priceWeekend != null && selected.priceWeekend !== selected.priceWeekday && (
                    <div><dt>{t.detail.weekend}</dt><dd>{selected.priceWeekend === 0 ? t.free : rupiah(selected.priceWeekend)}</dd></div>
                  )}
                  <div><dt>{t.detail.rating}</dt><dd>{selected.hasRating ? t.ratingOf(selected.rating, selected.votes || 0) : t.noRating}</dd></div>
                  {selected.address && <div><dt>{t.detail.address}</dt><dd>{selected.address}</dd></div>}
                </dl>
                <div className="dock-detail-links">
                  <button type="button" className="dock-fullmap-cta" onClick={onOpenFullPage}>
                    {t.chat.viewOnMap}
                  </button>
                  {selected.lat && selected.lng && (
                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${selected.lat},${selected.lng}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      {t.detail.maps}
                    </a>
                  )}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="feed"
                className="dock-feed-wrap"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.16 }}
              >
                <ChatFeed
                  t={t}
                  lang={lang}
                  server={server}
                  ready={ready}
                  total={total}
                  messages={messages}
                  pending={pending}
                  selectedId={selected?.id}
                  onSelect={onSelect}
                  onSend={onSend}
                  draft={draft}
                  onDraftChange={onDraftChange}
                  logRef={logRef}
                  inputRef={inputRef}
                  inputId="dock-ask"
                />
              </motion.div>
            )}
          </AnimatePresence>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}

import { useEffect, useMemo, useRef, useState } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { REGENCIES, fmtDec, priceLabel } from './copy.js'
import { EASE } from './motion.js'
import { ART_PATHS } from './Scenes.jsx'

function BotReplyText({ text, instant = false }) {
  const reduced = useReducedMotion()
  const tokens = useMemo(() => text.match(/\S+\s*/g) || [text], [text])
  const [shown, setShown] = useState(() => (instant || reduced ? tokens.length : 1))
  const doneRef = useRef(instant || reduced)

  useEffect(() => {
    if (instant || reduced || doneRef.current) {
      setShown(tokens.length)
      doneRef.current = true
      return undefined
    }
    const totalMs = Math.min(380, Math.max(120, tokens.length * 18))
    const start = performance.now()
    let raf = 0
    const step = (now) => {
      const progress = Math.max(0, Math.min(1, (now - start) / totalMs))
      setShown(Math.max(1, Math.ceil(tokens.length * progress)))
      if (progress < 1) {
        raf = requestAnimationFrame(step)
      } else {
        doneRef.current = true
      }
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [instant, reduced, tokens])

  return <p className="reply">{tokens.slice(0, shown).join('')}</p>
}

export function ResultList({ places, t, lang, selectedId, onSelect, showThumb = false }) {
  const locale = lang === 'id' ? 'id-ID' : 'en-US'
  return (
    <ol className={`results${showThumb ? ' is-page' : ''}`}>
      {places.map((p, i) => (
        <motion.li
          key={p.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.28, delay: 0.14 + Math.min(i, 6) * 0.045, ease: EASE }}
        >
          <motion.button
            type="button"
            className={`result${p.id === selectedId ? ' is-active' : ''}`}
            whileHover={{ x: 2 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => onSelect(p)}
          >
            <span className="result-rank" aria-hidden="true">{i + 1}</span>
            {showThumb && (
              <img
                src={ART_PATHS[p.regency] || ART_PATHS.hero}
                alt=""
                width="44"
                height="44"
                loading="lazy"
                className="result-thumb"
              />
            )}
            <span className="result-main">
              <span className="result-name">{p.name}</span>
              <span className="result-kind">{t.placeIn(p.tag, p.regency)}</span>
            </span>
            <span className="result-meta">
              <span>{priceLabel(p, t)}</span>
              <span>{p.hasRating ? `${fmtDec(p.rating, locale)}/5` : t.noRating}</span>
            </span>
          </motion.button>
        </motion.li>
      ))}
    </ol>
  )
}

export default function ChatFeed({
  variant = 'dock',
  t,
  lang,
  server,
  ready,
  total,
  messages,
  pending,
  selectedId,
  onSelect,
  onSend,
  draft,
  onDraftChange,
  logRef,
  inputRef,
  inputId,
}) {
  const isPage = variant === 'page'

  return (
    <>
      <div className={`log${isPage ? ' is-page' : ''}`} ref={logRef} aria-live="polite">
        {isPage && !messages.length ? (
          <motion.div
            className="welcome-card"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
          >
            <div className="welcome-banner">
              <img src={ART_PATHS.hero} alt="" className="welcome-banner-img" />
              <div className="welcome-banner-copy">
                <h1>{t.chat.emptyTitle}</h1>
                <p>{t.intro(total)}</p>
              </div>
            </div>
            {ready && (
              <div className="welcome-body">
                <p className="welcome-sub">{t.chat.emptySub}</p>
                <div className="prompt-grid">
                  {t.examples.map((e, i) => (
                    <motion.button
                      key={e}
                      type="button"
                      className="prompt-card"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: 0.08 + i * 0.05, ease: EASE }}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => onSend(e)}
                    >
                      <span>{e}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </motion.button>
                  ))}
                </div>
                <div className="regency-quick">
                  {REGENCIES.map((r, i) => (
                    <motion.button
                      key={r}
                      type="button"
                      className="regency-pill"
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: 0.24 + i * 0.035, ease: EASE }}
                      whileTap={{ scale: 0.96 }}
                      onClick={() => onSend(t.regions.items[r].question)}
                    >
                      {r}
                    </motion.button>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        ) : (
          <div className="msg bot intro">
            <p>{t.intro(total)}</p>
            {ready && !messages.length && (
              <div className="examples">
                <p className="examples-title">{t.tryAsking}</p>
                <ul>
                  {t.examples.map((e) => (
                    <li key={e}>
                      <button type="button" onClick={() => onSend(e)}>{e}</button>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        )}

        {server !== 'up' && (
          <p className={`status status-${server}`} role="status">{t.server[server]}</p>
        )}

        {messages.map((m, i) =>
          m.role === 'user' ? (
            <motion.p
              key={i}
              className="msg user"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.24, ease: EASE }}
            >
              {m.text}
            </motion.p>
          ) : (
            <motion.div
              key={i}
              className={`msg bot${m.error ? ' is-error' : ''}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.28, ease: EASE }}
            >
              <BotReplyText text={m.text} instant={Boolean(m.error) || i < messages.length - 1} />
              {m.places?.length > 0 && (
                <ResultList
                  places={m.places}
                  t={t}
                  lang={lang}
                  selectedId={selectedId}
                  onSelect={onSelect}
                  showThumb={isPage}
                />
              )}
            </motion.div>
          ),
        )}
        {pending && (
          <motion.div
            className="msg bot thinking"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
          >
            <span className="typing-dots" aria-hidden="true">
              <span className="typing-dot" />
              <span className="typing-dot" />
              <span className="typing-dot" />
            </span>
            <span className="typing-label">{t.thinking}</span>
          </motion.div>
        )}
      </div>

      <form
        className={`composer${isPage ? ' is-page' : ''}`}
        onSubmit={(e) => {
          e.preventDefault()
          onSend(draft)
        }}
      >
        <label htmlFor={inputId} className="sr-only">{t.placeholder}</label>
        <input
          id={inputId}
          ref={inputRef}
          value={draft}
          maxLength={500}
          autoComplete="off"
          placeholder={t.placeholder}
          disabled={!ready}
          onChange={(e) => onDraftChange(e.target.value)}
        />
        <motion.button
          type="submit"
          className="send"
          whileTap={{ scale: 0.94 }}
          disabled={!ready || pending || !draft.trim()}
          aria-label={t.send}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </motion.button>
      </form>
    </>
  )
}

import { REGENCIES, fmtDec, priceLabel } from './copy.js'
import { ART_PATHS } from './Scenes.jsx'

export function ResultList({ places, t, lang, selectedId, onSelect, showThumb = false }) {
  const locale = lang === 'id' ? 'id-ID' : 'en-US'
  return (
    <ol className={`results${showThumb ? ' is-page' : ''}`}>
      {places.map((p, i) => (
        <li key={p.id}>
          <button
            type="button"
            className={`result${p.id === selectedId ? ' is-active' : ''}`}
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
          </button>
        </li>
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
          <div className="welcome-card">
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
                  {t.examples.map((e) => (
                    <button key={e} type="button" className="prompt-card" onClick={() => onSend(e)}>
                      <span>{e}</span>
                      <span aria-hidden="true">&rarr;</span>
                    </button>
                  ))}
                </div>
                <div className="regency-quick">
                  {REGENCIES.map((r) => (
                    <button
                      key={r}
                      type="button"
                      className="regency-pill"
                      onClick={() => onSend(t.regions.items[r].question)}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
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
            <p key={i} className="msg user">{m.text}</p>
          ) : (
            <div key={i} className={`msg bot${m.error ? ' is-error' : ''}`}>
              <p className="reply">{m.text}</p>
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
            </div>
          ),
        )}
        {pending && <p className="msg bot thinking">{t.thinking}</p>}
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
        <button
          type="submit"
          className="send"
          disabled={!ready || pending || !draft.trim()}
          aria-label={t.send}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
        </button>
      </form>
    </>
  )
}

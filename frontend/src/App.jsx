import { useCallback, useEffect, useRef, useState } from 'react'
import * as api from './api.js'
import { COPY, fmtDec, priceLabel } from './copy.js'
import DiyMap from './DiyMap.jsx'
import PlaceSheet from './PlaceSheet.jsx'
import Hero from './Hero.jsx'
import Regions from './Regions.jsx'

function ResultList({ places, t, lang, selectedId, onSelect }) {
  const locale = lang === 'id' ? 'id-ID' : 'en-US'
  return (
    <ol className="results">
      {places.map((p, i) => (
        <li key={p.id}>
          <button className={`result${p.id === selectedId ? ' is-active' : ''}`} onClick={() => onSelect(p)}>
            <span className="result-rank" aria-hidden="true">{i + 1}</span>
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

export default function App() {
  const [lang, setLang] = useState('id')
  const [server, setServer] = useState('checking')
  const [total, setTotal] = useState(null)
  const [pts, setPts] = useState([])
  const [counts, setCounts] = useState({})
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  const [selected, setSelected] = useState(null)
  const logRef = useRef(null)
  const inputRef = useRef(null)
  const t = COPY[lang]

  useEffect(() => {
    const slow = setTimeout(() => setServer((s) => (s === 'checking' ? 'waking' : s)), 3000)
    api
      .health()
      .then((h) => {
        setTotal(h.places)
        setServer('up')
        api.meta().then((m) => setCounts(Object.fromEntries(m.regencies.map((r) => [r.name, r.count])))).catch(() => {})
        return api.points().then((r) => setPts(r.points))
      })
      .catch(() => setServer('down'))
      .finally(() => clearTimeout(slow))
    return () => clearTimeout(slow)
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  useEffect(() => {
    // Instant on purpose: a smooth scroll here cancels the page scroll from askFrom.
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages, pending])

  const send = useCallback(
    async (text) => {
      const message = text.trim()
      if (!message || pending || server !== 'up') return
      setDraft('')
      setSelected(null)
      setMessages((m) => [...m, { role: 'user', text: message }])
      setPending(true)
      try {
        const r = await api.chat(message, lang)
        setMessages((m) => [...m, { role: 'bot', text: r.reply, places: r.places }])
      } catch {
        setMessages((m) => [...m, { role: 'bot', text: COPY[lang].sendFailed, error: true }])
      } finally {
        setPending(false)
        inputRef.current?.focus({ preventScroll: true }) // do not cancel the page scroll in askFrom
      }
    },
    [lang, pending, server],
  )

  const lastResults = [...messages].reverse().find((m) => m.places?.length)?.places || []
  const results = lastResults.map((place, i) => ({ place, rank: i + 1 }))
  const closeSheet = useCallback(() => setSelected(null), [])
  const toggleLang = () => setLang(lang === 'id' ? 'en' : 'id')
  // Questions from the hero or a regency card land in the chat below.
  const askFrom = (text) => {
    send(text)
    requestAnimationFrame(() => document.getElementById('tanya').scrollIntoView({ behavior: 'smooth' }))
  }
  const ready = server === 'up'

  return (
    <>
    <Hero t={t} total={total} onAsk={askFrom} onToggleLang={toggleLang} />
    <section id="tanya" className="app" aria-label={t.nav.ask}>
      <header className="top">
        <div className="brand">
          <span className="wordmark">YOGA</span>
          <span className="tagline">{t.tagline}</span>
        </div>
        <button className="lang" onClick={toggleLang} lang={lang === 'id' ? 'en' : 'id'}>
          {t.langSwitch}
        </button>
      </header>

      <main className="conversation">
        <div className="log" ref={logRef} aria-live="polite">
          <div className="msg bot intro">
            <p>{t.intro(total)}</p>
            {ready && !messages.length && (
              <div className="examples">
                <p className="examples-title">{t.tryAsking}</p>
                <ul>
                  {t.examples.map((e) => (
                    <li key={e}><button onClick={() => send(e)}>{e}</button></li>
                  ))}
                </ul>
              </div>
            )}
          </div>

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
                  <ResultList places={m.places} t={t} lang={lang} selectedId={selected?.id} onSelect={setSelected} />
                )}
              </div>
            ),
          )}
          {pending && <p className="msg bot thinking">{t.thinking}</p>}
        </div>

        <form
          className="composer"
          onSubmit={(e) => {
            e.preventDefault()
            send(draft)
          }}
        >
          <label htmlFor="ask" className="sr-only">{t.placeholder}</label>
          <input
            id="ask"
            ref={inputRef}
            value={draft}
            maxLength={500}
            autoComplete="off"
            placeholder={t.placeholder}
            disabled={!ready}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit" className="send" disabled={!ready || pending || !draft.trim()} aria-label={t.send}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M5 12l7-7 7 7" /></svg>
          </button>
        </form>
      </main>

      <aside className="atlas" aria-label={t.mapTitle}>
        <div className="atlas-map">
          <DiyMap pts={pts} results={results} selectedId={selected?.id} onSelect={setSelected} t={t} />
        </div>
        <p className="atlas-note">{t.mapNote}</p>
        {selected && <PlaceSheet place={selected} t={t} onClose={closeSheet} />}
      </aside>
    </section>
    <Regions t={t} counts={counts} lang={lang} onAsk={askFrom} />
    <footer className="foot">
      <p>{t.footer.data}</p>
      <p>{t.footer.art} <a href="https://github.com/Devaaldo/YOGA-Chatbot">{t.footer.code}</a></p>
    </footer>
    </>
  )
}

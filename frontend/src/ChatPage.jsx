import { useEffect, useRef } from 'react'
import ChatFeed from './ChatFeed.jsx'
import DiyMap from './DiyMap.jsx'
import PlaceSheet from './PlaceSheet.jsx'

export default function ChatPage({
  t,
  lang,
  server,
  ready,
  total,
  pts,
  results,
  messages,
  pending,
  selected,
  onSelect,
  onCloseSheet,
  onSend,
  draft,
  onDraftChange,
  onToggleLang,
  onBackHome,
}) {
  const logRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages, pending])

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })
  }, [])

  return (
    <section className="app" aria-label={t.nav.chatPage}>
      <header className="top">
        <div className="brand">
          <button type="button" className="back-home" onClick={onBackHome} aria-label={t.nav.homeLabel}>
            &larr; {t.chat.backHome}
          </button>
          <span className="wordmark">YOGA</span>
          <span className="tagline">{t.tagline}</span>
        </div>
        <button type="button" className="lang" onClick={onToggleLang} lang={lang === 'id' ? 'en' : 'id'}>
          {t.langSwitch}
        </button>
      </header>

      <main className="conversation">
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
          inputId="ask"
        />
      </main>

      <aside className="atlas" aria-label={t.mapTitle}>
        <div className="atlas-map">
          <DiyMap pts={pts} results={results} selectedId={selected?.id} onSelect={onSelect} t={t} />
        </div>
        <p className="atlas-note">{t.mapNote}</p>
        {selected && <PlaceSheet place={selected} t={t} onClose={onCloseSheet} />}
      </aside>
    </section>
  )
}

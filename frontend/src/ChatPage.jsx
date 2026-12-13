import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import ChatFeed from './ChatFeed.jsx'
import DiyMap from './DiyMap.jsx'
import PlaceSheet from './PlaceSheet.jsx'
import { EASE, SPRING } from './motion.js'
import { KawungMark } from './Scenes.jsx'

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
  onClearChat,
  onSend,
  draft,
  onDraftChange,
  onToggleLang,
  onBackHome,
}) {
  const [mobileTab, setMobileTab] = useState('chat')
  const logRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight })
  }, [messages, pending])

  useEffect(() => {
    inputRef.current?.focus({ preventScroll: true })
  }, [])

  const handleSelectPlace = (place) => {
    onSelect(place)
    if (window.innerWidth < 960) {
      setMobileTab('map')
    }
  }

  return (
    <motion.section
      className={`app tab-${mobileTab}`}
      aria-label={t.nav.chatPage}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.25, ease: EASE }}
    >
      <header className="chatpage-top">
        <div className="chatpage-left">
          <button type="button" className="back-home" onClick={onBackHome} aria-label={t.nav.homeLabel}>
            &larr; {t.chat.backHome}
          </button>
          <span className="chatpage-brand">
            <KawungMark size={30} ground="#fffdf7" />
            YOGA
          </span>
          <span className="chatpage-status">
            <span className={`fab-status is-${server}`} aria-hidden="true" />
            <span>{ready ? t.chat.ready(total) : t.server[server]}</span>
          </span>
        </div>

        <div className="chatpage-right">
          {messages.length > 0 && (
            <button type="button" className="chatpage-action" onClick={onClearChat}>
              {t.chat.newChat}
            </button>
          )}
          <button
            type="button"
            className="chatpage-lang"
            onClick={onToggleLang}
            lang={lang === 'id' ? 'en' : 'id'}
          >
            {t.langSwitch}
          </button>
        </div>
      </header>

      <div className="chatpage-tabs" role="tablist" aria-label={t.nav.chatPage}>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'chat'}
          className={`chatpage-tab${mobileTab === 'chat' ? ' is-active' : ''}`}
          onClick={() => setMobileTab('chat')}
        >
          <span>{t.chat.tabChat}</span>
          {mobileTab === 'chat' && (
            <motion.span layoutId="chatpage-tab-line" className="chatpage-tab-line" transition={SPRING} />
          )}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={mobileTab === 'map'}
          className={`chatpage-tab${mobileTab === 'map' ? ' is-active' : ''}`}
          onClick={() => setMobileTab('map')}
        >
          <span>
            {t.chat.tabMap}
            {results.length > 0 ? ` (${results.length})` : ''}
          </span>
          {mobileTab === 'map' && (
            <motion.span layoutId="chatpage-tab-line" className="chatpage-tab-line" transition={SPRING} />
          )}
        </button>
      </div>

      <main className="conversation">
        <ChatFeed
          variant="page"
          t={t}
          lang={lang}
          server={server}
          ready={ready}
          total={total}
          messages={messages}
          pending={pending}
          selectedId={selected?.id}
          onSelect={handleSelectPlace}
          onSend={onSend}
          draft={draft}
          onDraftChange={onDraftChange}
          logRef={logRef}
          inputRef={inputRef}
          inputId="ask"
        />
      </main>

      <aside className="atlas" aria-label={t.mapTitle}>
        <DiyMap
          pts={pts}
          results={results}
          selectedId={selected?.id}
          total={total}
          onSelect={onSelect}
          t={t}
        />
        <AnimatePresence>
          {selected && <PlaceSheet key={selected.id} place={selected} lang={lang} t={t} onClose={onCloseSheet} />}
        </AnimatePresence>
      </aside>
    </motion.section>
  )
}

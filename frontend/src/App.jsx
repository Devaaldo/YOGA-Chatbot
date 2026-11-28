import { useCallback, useEffect, useMemo, useState } from 'react'
import { MotionConfig, motion } from 'motion/react'
import * as api from './api.js'
import { COPY } from './copy.js'
import { CountUp, EASE, VIEWPORT } from './motion.js'
import TopNav from './TopNav.jsx'
import Hero from './Hero.jsx'
import PopularSection from './PopularSection.jsx'
import AboutSection from './AboutSection.jsx'
import Regions from './Regions.jsx'
import HighlightsSection from './HighlightsSection.jsx'
import SearchSection from './SearchSection.jsx'
import ChatWidget from './ChatWidget.jsx'
import ChatPage from './ChatPage.jsx'

function readViewFromHash() {
  return window.location.hash === '#/chat' ? 'chat' : 'home'
}

// Keep the 4 landing spotlight cards strictly inside DIY (skip known Central Java border entries).
const BORDER_OUTLIERS = /\b(borobudur|mendut|pawon|ngawen|sewu|plaosan)\b/i

function pickPopularPlaces(items) {
  const diy = items.filter((p) => !BORDER_OUTLIERS.test(p.name))
  const highVoted = diy.filter((p) => p.hasRating && (p.votes || 0) >= 300)
  const pool = (highVoted.length >= 4 ? highVoted : diy.filter((p) => p.hasRating))
    .slice()
    .sort((a, b) => (b.votes || 0) - (a.votes || 0) || (b.rating || 0) - (a.rating || 0))
  const chosen = []
  const seenRegencies = new Set()
  for (const p of pool) {
    if (!seenRegencies.has(p.regency)) {
      chosen.push(p)
      seenRegencies.add(p.regency)
      if (chosen.length === 4) return chosen
    }
  }
  for (const p of pool) {
    if (!chosen.some((c) => c.id === p.id)) {
      chosen.push(p)
      if (chosen.length === 4) break
    }
  }
  return chosen
}

export default function App() {
  const [view, setView] = useState(readViewFromHash)
  const [chatOpen, setChatOpen] = useState(false)
  const [lang, setLang] = useState('id')
  const [server, setServer] = useState('checking')
  const [total, setTotal] = useState(null)
  const [pts, setPts] = useState([])
  const [counts, setCounts] = useState({})
  const [catalogSample, setCatalogSample] = useState([])
  const [messages, setMessages] = useState([])
  const [draft, setDraft] = useState('')
  const [pending, setPending] = useState(false)
  const [selected, setSelected] = useState(null)
  const t = COPY[lang]

  useEffect(() => {
    const slow = setTimeout(() => setServer((s) => (s === 'checking' ? 'waking' : s)), 3000)
    api
      .health()
      .then((h) => {
        setTotal(h.places)
        setServer('up')
        api.meta().then((m) => setCounts(Object.fromEntries(m.regencies.map((r) => [r.name, r.count])))).catch(() => {})
        api.places(160).then((r) => setCatalogSample(r.items || [])).catch(() => {})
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
    const onHash = () => setView(readViewFromHash())
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const openChatPage = useCallback(() => {
    if (window.location.hash !== '#/chat') {
      window.location.hash = '#/chat'
    }
    setView('chat')
    setChatOpen(false)
  }, [])

  const goHome = useCallback((sectionId) => {
    if (window.location.hash === '#/chat') {
      window.history.replaceState(null, '', sectionId ? `#${sectionId}` : '#')
    }
    setView('home')
    if (sectionId) {
      requestAnimationFrame(() => document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }))
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }, [])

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
      }
    },
    [lang, pending, server],
  )

  const askInWidget = useCallback(
    (text) => {
      setChatOpen(true)
      send(text)
    },
    [send],
  )

  const askInFullPage = useCallback(
    (text) => {
      openChatPage()
      send(text)
    },
    [openChatPage, send],
  )

  const openPlaceOnMap = useCallback(
    (place) => {
      setSelected(place)
      openChatPage()
    },
    [openChatPage],
  )

  const popularPlaces = useMemo(() => pickPopularPlaces(catalogSample), [catalogSample])
  const lastResults = [...messages].reverse().find((m) => m.places?.length)?.places || []
  const visiblePlaces =
    selected && !lastResults.some((p) => p.id === selected.id)
      ? [selected, ...lastResults.slice(0, 5)]
      : lastResults
  const results = visiblePlaces.map((place, i) => ({ place, rank: i + 1 }))
  const closeSheet = useCallback(() => setSelected(null), [])
  const clearChat = useCallback(() => {
    setMessages([])
    setSelected(null)
    setDraft('')
  }, [])
  const toggleLang = () => setLang((l) => (l === 'id' ? 'en' : 'id'))
  const ready = server === 'up'
  const locale = lang === 'id' ? 'id-ID' : 'en-US'

  const statItems = [
    { value: total || 2559, label: t.stats.places },
    { value: 5, label: t.stats.regencies },
    { value: 12, label: t.stats.intents },
    { value: 2, label: t.stats.languages },
  ]

  return (
    <MotionConfig reducedMotion="user">
      {view === 'chat' ? (
        <ChatPage
          t={t}
          lang={lang}
          server={server}
          ready={ready}
          total={total}
          pts={pts}
          results={results}
          messages={messages}
          pending={pending}
          selected={selected}
          onSelect={setSelected}
          onCloseSheet={closeSheet}
          onClearChat={clearChat}
          onSend={send}
          draft={draft}
          onDraftChange={setDraft}
          onToggleLang={toggleLang}
          onBackHome={() => goHome()}
        />
      ) : (
        <>
          <TopNav
            t={t}
            onToggleLang={toggleLang}
            onOpenChatPage={openChatPage}
            onScrollTo={(id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
          />
          <main>
            <Hero
              t={t}
              lang={lang}
              total={total}
              onStartChat={() => setChatOpen(true)}
              onHeroSearch={askInFullPage}
            />
            <PopularSection
              t={t}
              lang={lang}
              server={server}
              places={popularPlaces}
              onSelectPopular={openPlaceOnMap}
              onAskCategory={askInWidget}
              onOpenChatPage={openChatPage}
            />
            <AboutSection t={t} total={total} onOpenChatPage={openChatPage} />
            <Regions t={t} counts={counts} lang={lang} onAsk={askInWidget} />
            <HighlightsSection t={t} onAsk={askInWidget} />
            <SearchSection t={t} lang={lang} onSearchSubmit={askInFullPage} />
          </main>
          <footer className="foot">
            <div className="stats-strip" aria-label={t.stats.places}>
              {statItems.map((st, idx) => (
                <motion.div
                  key={st.label}
                  className="stat-item"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={VIEWPORT}
                  transition={{ duration: 0.45, delay: idx * 0.06, ease: EASE }}
                >
                  <strong><CountUp value={st.value} locale={locale} /></strong>
                  <span>{st.label}</span>
                </motion.div>
              ))}
            </div>
            <div className="foot-inner">
              <p>{t.footer.data}</p>
              <p>
                {t.footer.art}{' '}
                <button type="button" className="foot-link" onClick={openChatPage}>{t.nav.chatPage}</button>{' '}
                &middot;{' '}
                <a href="https://github.com/Devaaldo/YOGA-Chatbot">{t.footer.code}</a>
              </p>
            </div>
          </footer>
          <ChatWidget
            open={chatOpen}
            onOpen={() => setChatOpen(true)}
            onClose={() => setChatOpen(false)}
            onOpenFullPage={openChatPage}
            t={t}
            lang={lang}
            server={server}
            ready={ready}
            total={total}
            messages={messages}
            pending={pending}
            selected={selected}
            onSelect={setSelected}
            onClearSelect={closeSheet}
            onSend={send}
            draft={draft}
            onDraftChange={setDraft}
          />
        </>
      )}
    </MotionConfig>
  )
}

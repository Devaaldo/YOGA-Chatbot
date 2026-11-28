import { useCallback, useEffect, useState } from 'react'
import * as api from './api.js'
import { COPY } from './copy.js'
import TopNav from './TopNav.jsx'
import Hero from './Hero.jsx'
import AboutSection from './AboutSection.jsx'
import Regions from './Regions.jsx'
import HighlightsSection from './HighlightsSection.jsx'
import SearchSection from './SearchSection.jsx'
import ChatWidget from './ChatWidget.jsx'
import ChatPage from './ChatPage.jsx'

function readViewFromHash() {
  return window.location.hash === '#/chat' ? 'chat' : 'home'
}

export default function App() {
  const [view, setView] = useState(readViewFromHash)
  const [chatOpen, setChatOpen] = useState(false)
  const [lang, setLang] = useState('id')
  const [server, setServer] = useState('checking')
  const [total, setTotal] = useState(null)
  const [pts, setPts] = useState([])
  const [counts, setCounts] = useState({})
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

  const lastResults = [...messages].reverse().find((m) => m.places?.length)?.places || []
  const results = lastResults.map((place, i) => ({ place, rank: i + 1 }))
  const closeSheet = useCallback(() => setSelected(null), [])
  const toggleLang = () => setLang((l) => (l === 'id' ? 'en' : 'id'))
  const ready = server === 'up'

  if (view === 'chat') {
    return (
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
        onSend={send}
        draft={draft}
        onDraftChange={setDraft}
        onToggleLang={toggleLang}
        onBackHome={() => goHome()}
      />
    )
  }

  return (
    <>
      <TopNav
        t={t}
        onToggleLang={toggleLang}
        onOpenChatPage={openChatPage}
        onScrollTo={(id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}
      />
      <main>
        <Hero t={t} total={total} onStartChat={() => setChatOpen(true)} />
        <AboutSection t={t} total={total} onOpenChatPage={openChatPage} />
        <Regions t={t} counts={counts} lang={lang} onAsk={askInWidget} />
        <HighlightsSection t={t} onAsk={askInWidget} />
        <SearchSection t={t} lang={lang} onSearchSubmit={askInFullPage} />
      </main>
      <footer className="foot">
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
  )
}

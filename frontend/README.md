# YOGA web

Editorial Yogyakarta travel showcase paired with **YOGA Chatbot**, reachable via a floating bottom-right chat dock on the landing page or a dedicated `#/chat` Chat + interactive Leaflet 2,559-point Map workspace. Design decisions live in [`DESIGN.md`](DESIGN.md).

## Run locally

Backend, from the repository root:

```powershell
$env:PYTHONPATH="src"
python -m uvicorn api.server:app --port 8000
```

Frontend:

```powershell
cd frontend
npm install
npm run dev        # http://localhost:5173
```

`VITE_API_URL` sets the API base (default `http://localhost:8000`, see `.env.example`).

## What it calls

| Call | Used for |
| --- | --- |
| `GET /api/health` | connection state and the catalogue size in the greeting |
| `GET /api/points` | `[id, lat, lng]` for every place, drawn on `DiyMap` Canvas layer |
| `GET /api/meta` | place count per regency |
| `GET /api/places` | top-voted Yogyakarta places for the popular cards strip |
| `POST /api/chat` | reply text plus up to six ranked places |

If `/api/health` does not answer within 3 s the UI reports that the server is starting (Render free tier cold start); if unreachable, input is disabled with zero fake sample data.

## Files

```
src/main.jsx              mounts <App>
src/App.jsx               view routing (#/chat vs home), shared chat & map state, layout composition
src/Footer.jsx            4-zone dark-slate editorial footer with live WIB clock, sitemap & stats
src/TopNav.jsx            adaptive top navigation bar across light/dark sections
src/Hero.jsx              full-bleed hero with parallax and floating pill quick-search
src/PopularSection.jsx    four top-reviewed DIY destination cards + six category chips
src/AboutSection.jsx      Philosophical Axis overview section
src/Regions.jsx           dark interactive 5-regency carousel with elevated teal card
src/HighlightsSection.jsx coastal highlight showcase with overlapping card art
src/SearchSection.jsx     high-key trip builder submitting into #/chat
src/ChatWidget.jsx        floating bottom-right chatbot dock
src/ChatPage.jsx          dedicated #/chat workspace with mobile Obrolan/Peta switcher
src/ChatFeed.jsx          shared welcome card, conversation log, ResultList & composer
src/DiyMap.jsx            Leaflet + OpenStreetMap map, 2,559-dot Canvas layer & Sumbu Filosofi
src/PlaceSheet.jsx        editorial place details overlay with painterly artwork banner
src/Scenes.jsx            WebP artwork paths and responsive image helpers
src/copy.js               all user-facing copy (ID & EN) and shared trip query builder
src/motion.js             shared easing/spring tokens and viewport-triggered CountUp
src/InteractiveMotion.jsx Magnetic CTAs, 3D TiltCard, cursor spotlight surface & HoverPreview
src/JogjaRelief3D.jsx     lazy-loaded WebGL Three.js 3D Yogyakarta terrain & Sumbu Filosofi
src/api.js                fetch wrapper with timeouts
src/styles.css            tokens, section moods, responsive layout, Leaflet pins, chat dock
public/art/               seven 16:9 WebP landscape illustrations (< 300 KB each)
```

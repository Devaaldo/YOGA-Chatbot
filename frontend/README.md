# YOGA web

The YOGA website: an illustrated hero with a question box, the chat with a map
of the catalogue (a band above the chat on phones), and the five regencies. Design
decisions are in [`DESIGN.md`](DESIGN.md).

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

`VITE_API_URL` sets the API base (default `http://localhost:8000`, see
`.env.example`). On Netlify, set it to the Render URL before building.

## What it calls

| Call | Used for |
| --- | --- |
| `GET /api/health` | connection state and the catalogue size in the greeting |
| `GET /api/points` | `[id, lat, lng]` for every place, drawn as the map |
| `GET /api/meta` | place count per regency |
| `POST /api/chat` | reply text plus up to six ranked places |

If `/api/health` does not answer within 3 s the page says the server is
starting (Render's free tier sleeps); if it fails, the page says so and locks
the input. There is no sample data.

## Files

```
src/main.jsx       mounts <App>
src/App.jsx        page order, conversation, ranked results, composer
src/Hero.jsx       illustrated hero with the question box and parallax
src/Regions.jsx    the five regencies
src/Scenes.jsx     hand-drawn SVG scenes
src/DiyMap.jsx     catalogue map, Sumbu Filosofi line, answer markers
src/PlaceSheet.jsx place details
src/copy.js        all user-facing text, Indonesian and English
src/api.js         fetch wrapper with timeouts
src/styles.css     tokens and layout
```

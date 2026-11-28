import { useMemo } from 'react'

// Sumbu Filosofi: Merapi, Tugu, Kraton, Panggung Krapyak, Parangkusumo.
const AXIS = [
  [-7.5407, 110.4457],
  [-7.7829, 110.3671],
  [-7.8053, 110.3642],
  [-7.8253, 110.3617],
  [-8.0236, 110.3197],
]
const LANDMARKS = [
  { name: 'Merapi', at: AXIS[0], dx: 6 },
  { name: 'Kraton', at: AXIS[2], dx: -6, anchor: 'end' },
]

const W = 1000
const PAD = 24

// Whole province by default; once there are answers, zoom to them with room around.
function fitView(xys, fullH) {
  if (!xys.length) return [0, 0, W, fullH]
  const xs = xys.map((p) => p[0])
  const ys = xys.map((p) => p[1])
  const w = Math.max(Math.max(...xs) - Math.min(...xs) + 160, 220)
  const h = Math.max(Math.max(...ys) - Math.min(...ys) + 160, 160)
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2
  const cy = (Math.max(...ys) + Math.min(...ys)) / 2
  return [cx - w / 2, cy - h / 2, w, h]
}

// Equirectangular projection scaled to the catalogue's own bounding box.
function useProjection(pts) {
  return useMemo(() => {
    if (!pts.length) return null
    const lats = pts.map((p) => p[1]).concat(AXIS.map((a) => a[0]))
    const lngs = pts.map((p) => p[2]).concat(AXIS.map((a) => a[1]))
    const [minLat, maxLat] = [Math.min(...lats), Math.max(...lats)]
    const [minLng, maxLng] = [Math.min(...lngs), Math.max(...lngs)]
    const k = Math.cos(((minLat + maxLat) / 2) * (Math.PI / 180))
    const scale = (W - PAD * 2) / ((maxLng - minLng) * k)
    const h = (maxLat - minLat) * scale + PAD * 2
    const xy = (lat, lng) => [PAD + (lng - minLng) * k * scale, PAD + (maxLat - lat) * scale]
    return { xy, h }
  }, [pts])
}

export default function DiyMap({ pts, results, selectedId, onSelect, t }) {
  const proj = useProjection(pts)
  if (!proj) return <p className="map-waiting">{t.mapWaiting}</p>

  const axis = AXIS.map(([la, ln]) => proj.xy(la, ln).join(',')).join(' ')
  const view = fitView(results.filter((r) => r.place.lat && r.place.lng).map((r) => proj.xy(r.place.lat, r.place.lng)), proj.h)
  // k = how much of the full map is visible; marks scale with it so they keep their on-screen size.
  const k = Math.max(view[2] / W, view[3] / proj.h)
  // Draw selected last so it sits on top of its neighbours.
  const ordered = [...results].sort((a, b) => (a.place.id === selectedId) - (b.place.id === selectedId))

  return (
    <svg className="map" viewBox={view.join(' ')} style={{ '--k': k }} role="img" aria-label={t.mapTitle}>
      <g className="map-dots">
        {pts.map(([id, la, ln]) => {
          const [x, y] = proj.xy(la, ln)
          return <circle key={id} cx={x} cy={y} />
        })}
      </g>
      <polyline className="map-axis" points={axis} />
      {LANDMARKS.map((l) => {
        const [x, y] = proj.xy(...l.at)
        return (
          <text key={l.name} className="map-landmark" x={x + l.dx * k} y={y + 6 * k} textAnchor={l.anchor || 'start'}>
            {l.name}
          </text>
        )
      })}
      {ordered.map(({ place, rank }) => {
        if (!place.lat || !place.lng) return null
        const [x, y] = proj.xy(place.lat, place.lng)
        const active = place.id === selectedId
        return (
          <g
            key={place.id}
            className={`map-hit${active ? ' is-active' : ''}`}
            transform={`translate(${x} ${y})`}
            onClick={() => onSelect(place)}
            aria-hidden="true"
          >
            <circle />
            <text dy="0.35em">{rank}</text>
          </g>
        )
      })}
    </svg>
  )
}

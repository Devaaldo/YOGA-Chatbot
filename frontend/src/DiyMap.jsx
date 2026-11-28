import { useCallback, useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

const DIY_CENTER = [-7.81, 110.37]
const DIY_ZOOM = 10

// Sumbu Filosofi: Merapi, Tugu, Kraton, Panggung Krapyak, Parangkusumo.
const AXIS = [
  [-7.5407, 110.4457],
  [-7.7829, 110.3671],
  [-7.8053, 110.3642],
  [-7.8253, 110.3617],
  [-8.0236, 110.3197],
]

const LANDMARKS = [
  { name: 'Merapi', at: AXIS[0], direction: 'right' },
  { name: 'Kraton', at: AXIS[2], direction: 'left' },
]

export default function DiyMap({ pts, results, selectedId, total, onSelect, t }) {
  const containerRef = useRef(null)
  const mapRef = useRef(null)
  const dotsLayerRef = useRef(null)
  const markersLayerRef = useRef(null)
  const onSelectRef = useRef(onSelect)
  const lastResultsKeyRef = useRef('')
  const pendingCoordsRef = useRef([])
  const wasHiddenRef = useRef(false)

  useEffect(() => {
    onSelectRef.current = onSelect
  }, [onSelect])

  const frameCoords = useCallback((map, coords) => {
    if (!map) return
    if (coords.length === 1) {
      map.flyTo(coords[0], 13, { duration: 0.6 })
    } else if (coords.length > 1) {
      map.fitBounds(L.latLngBounds(coords), {
        padding: [68, 68],
        maxZoom: 14,
        animate: true,
      })
    } else {
      map.setView(DIY_CENTER, DIY_ZOOM, { animate: true })
    }
  }, [])

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    const map = L.map(containerRef.current, {
      center: DIY_CENTER,
      zoom: DIY_ZOOM,
      zoomControl: false,
      attributionControl: true,
    })

    L.control.zoom({ position: 'bottomright' }).addTo(map)

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 19,
      attribution: '&copy; OpenStreetMap contributors',
    }).addTo(map)

    dotsLayerRef.current = L.layerGroup().addTo(map)

    L.polyline(AXIS, {
      color: '#22357a',
      weight: 2.5,
      opacity: 0.78,
      dashArray: '7 6',
    }).addTo(map)

    LANDMARKS.forEach((lm) => {
      L.circleMarker(lm.at, {
        radius: 4,
        fillColor: '#22357a',
        fillOpacity: 0.9,
        color: '#ffffff',
        weight: 1.5,
        interactive: false,
      })
        .bindTooltip(lm.name, {
          permanent: true,
          direction: lm.direction,
          className: 'map-landmark-tip',
          offset: [lm.direction === 'right' ? 6 : -6, 0],
        })
        .addTo(map)
    })

    markersLayerRef.current = L.layerGroup().addTo(map)
    mapRef.current = map

    const ro = new ResizeObserver((entries) => {
      const rect = entries[0]?.contentRect
      if (!rect || rect.width === 0 || rect.height === 0) {
        wasHiddenRef.current = true
        return
      }
      map.invalidateSize()
      if (wasHiddenRef.current) {
        wasHiddenRef.current = false
        frameCoords(map, pendingCoordsRef.current)
      }
    })
    ro.observe(containerRef.current)

    return () => {
      ro.disconnect()
      map.remove()
      mapRef.current = null
    }
  }, [frameCoords])

  // Render all 2,559 catalogue dots smoothly on a single Canvas layer.
  useEffect(() => {
    const group = dotsLayerRef.current
    if (!group) return
    group.clearLayers()
    if (!pts.length) return

    const renderer = L.canvas({ padding: 0.5 })
    for (const [, lat, lng] of pts) {
      if (!lat || !lng) continue
      L.circleMarker([lat, lng], {
        renderer,
        radius: 2.6,
        fillColor: '#22357a',
        fillOpacity: 0.36,
        stroke: false,
        interactive: false,
      }).addTo(group)
    }
  }, [pts])

  // Render numbered 1..6 markers and fit/pan camera.
  useEffect(() => {
    const map = mapRef.current
    const group = markersLayerRef.current
    if (!map || !group) return

    group.clearLayers()
    const validCoords = []
    const ordered = [...results].sort(
      (a, b) => (a.place.id === selectedId) - (b.place.id === selectedId),
    )

    for (const { place, rank } of ordered) {
      if (!place.lat || !place.lng) continue
      validCoords.push([place.lat, place.lng])
      const active = place.id === selectedId
      const icon = L.divIcon({
        className: 'map-pin-wrap',
        html: `<span class="map-pin${active ? ' is-active' : ''}">${rank}</span>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15],
      })
      L.marker([place.lat, place.lng], {
        icon,
        zIndexOffset: active ? 500 : 100 - rank,
        title: place.name,
      })
        .on('click', () => onSelectRef.current?.(place))
        .addTo(group)
    }

    pendingCoordsRef.current = validCoords
    const size = map.getSize()
    if (size.x === 0 || size.y === 0) {
      wasHiddenRef.current = true
      return
    }

    const key = results.map((r) => r.place.id).join(',')
    if (key !== lastResultsKeyRef.current) {
      lastResultsKeyRef.current = key
      frameCoords(map, validCoords)
    } else if (selectedId != null) {
      const hit = results.find((r) => r.place.id === selectedId)
      if (hit?.place.lat && hit?.place.lng) {
        const target = [hit.place.lat, hit.place.lng]
        if (map.getZoom() < 12) {
          map.setView(target, 13, { animate: true })
        } else {
          map.panTo(target, { animate: true })
        }
      }
    }
  }, [results, selectedId, frameCoords])

  const resetView = useCallback(() => {
    mapRef.current?.setView(DIY_CENTER, DIY_ZOOM, { animate: true })
  }, [])

  return (
    <div className="map-shell">
      <div ref={containerRef} className="leaflet-host" role="region" aria-label={t.mapTitle} />
      <div className="map-overlay-top">
        <span className="map-pill">
          {pts.length ? t.chat.mapBadge(total, results.length) : t.mapWaiting}
        </span>
        <button type="button" className="map-reset-btn" onClick={resetView}>
          {t.chat.resetMap}
        </button>
      </div>
    </div>
  )
}

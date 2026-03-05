import { useMapEvents } from 'react-leaflet'
import { useMapStore } from '../../../store/useMapStore'

export default function CoordinatesDisplay() {
  const hoveredCoords = useMapStore((s) => s.hoveredCoords)
  const setHoveredCoords = useMapStore((s) => s.setHoveredCoords)

  useMapEvents({
    mousemove(e) {
      setHoveredCoords({ lat: e.latlng.lat, lng: e.latlng.lng })
    },
    mouseout() {
      setHoveredCoords(null)
    },
  })

  if (!hoveredCoords) return null

  const lat = hoveredCoords.lat.toFixed(4)
  const lng = hoveredCoords.lng.toFixed(4)
  const latDir = hoveredCoords.lat >= 0 ? 'N' : 'S'
  const lngDir = hoveredCoords.lng >= 0 ? 'E' : 'W'

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '40px',
        right: '10px',
        zIndex: 1000,
        background: 'var(--bg-secondary)',
        border: '1px solid var(--border)',
        borderRadius: '4px',
        padding: '4px 8px',
        fontFamily: 'monospace',
        fontSize: '11px',
        color: 'var(--text-primary)',
        pointerEvents: 'none',
        letterSpacing: '0.03em',
      }}
    >
      {Math.abs(parseFloat(lat))}°{latDir} {Math.abs(parseFloat(lng))}°{lngDir}
    </div>
  )
}

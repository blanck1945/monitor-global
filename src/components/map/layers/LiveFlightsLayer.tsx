import { Marker, Tooltip } from 'react-leaflet'
import L from 'leaflet'
import { useLayerStore } from '../../../store/useLayerStore'
import { useFlightsStore } from '../../../store/useFlightsStore'
import { useOpenSkyFlights } from '../../../hooks/useOpenSkyFlights'
import type { Flight } from '../../../types/flights'

function makeAircraftIcon(heading: number | null, altitude: number | null) {
  const deg = heading ?? 0
  // Color by altitude: red=low, yellow=mid, cyan=high
  let color = '#38bdf8'
  if (altitude != null) {
    if (altitude < 3000) color = '#ef4444'
    else if (altitude < 8000) color = '#eab308'
  }

  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18"
         style="transform:rotate(${deg}deg);transform-origin:center">
      <polygon points="9,1 12,14 9,11 6,14" fill="${color}" opacity="0.9"/>
      <line x1="5" y1="8" x2="13" y2="8" stroke="${color}" stroke-width="1.2" opacity="0.7"/>
    </svg>`

  return L.divIcon({
    html: svg,
    className: '',
    iconSize: [18, 18],
    iconAnchor: [9, 9],
  })
}

function AircraftMarker({ flight }: { flight: Flight }) {
  const icon = makeAircraftIcon(flight.true_track, flight.baro_altitude)
  const alt = flight.baro_altitude != null ? `${Math.round(flight.baro_altitude)}m` : '?'
  const spd = flight.velocity != null ? `${Math.round(flight.velocity * 1.94384)} kt` : '?'

  return (
    <Marker
      position={[flight.latitude, flight.longitude]}
      icon={icon}
    >
      <Tooltip direction="top" offset={[0, -6]} opacity={0.95}>
        <div style={{ fontFamily: 'monospace', fontSize: '11px', lineHeight: 1.6 }}>
          <strong style={{ color: '#38bdf8' }}>{flight.callsign ?? flight.icao24}</strong>
          <br />
          {flight.origin_country}
          <br />
          ALT {alt} · SPD {spd}
          {flight.true_track != null && ` · HDG ${Math.round(flight.true_track)}°`}
        </div>
      </Tooltip>
    </Marker>
  )
}

export default function LiveFlightsLayer() {
  // Hook lives here — only polls when layer is visible
  useOpenSkyFlights()

  const isVisible = useLayerStore((s) => s.layers['live-flights'].visible)
  const flights = useFlightsStore((s) => s.flights)

  if (!isVisible) return null

  return (
    <>
      {flights.map((f) => (
        <AircraftMarker key={f.icao24} flight={f} />
      ))}
    </>
  )
}

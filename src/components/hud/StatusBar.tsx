import { useFlightsStore } from '../../store/useFlightsStore'
import { useLayerStore } from '../../store/useLayerStore'

function formatTime(ts: number | null): string {
  if (!ts) return '--'
  return new Date(ts).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })
}

export default function StatusBar() {
  const flights = useFlightsStore((s) => s.flights)
  const lastUpdated = useFlightsStore((s) => s.lastUpdated)
  const flightsLoading = useFlightsStore((s) => s.loading)
  const flightsError = useFlightsStore((s) => s.error)
  const flightsVisible = useLayerStore((s) => s.layers['live-flights'].visible)

  const isOnline = flightsVisible && (flights.length > 0 || flightsLoading)
  const aircraftCount = flightsVisible ? (flightsLoading && flights.length === 0 ? '…' : String(flights.length)) : '--'

  return (
    <footer
      style={{
        height: '32px',
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: '16px',
        flexShrink: 0,
        zIndex: 50,
        position: 'relative',
      }}
    >
      {/* Connection dot */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
        <span
          style={{
            width: '6px',
            height: '6px',
            borderRadius: '50%',
            background: flightsError ? 'var(--accent-red)' : isOnline ? 'var(--accent-green)' : '#4b5563',
            display: 'block',
            boxShadow: isOnline && !flightsError ? '0 0 5px var(--accent-green)' : 'none',
          }}
        />
        <span
          style={{
            fontSize: '10px',
            color: flightsError ? 'var(--accent-red)' : isOnline ? 'var(--accent-green)' : 'var(--text-secondary)',
            letterSpacing: '0.05em',
          }}
        >
          {flightsError ? 'ERROR' : isOnline ? 'LIVE' : 'OFFLINE'}
        </span>
      </div>

      <div style={{ width: '1px', height: '14px', background: 'var(--border)' }} />

      <span style={{ fontSize: '11px', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
        AIRCRAFT:{' '}
        <span style={{ color: flightsVisible && flights.length > 0 ? 'var(--accent-blue)' : 'var(--text-primary)' }}>
          {aircraftCount}
        </span>
        {' | '}
        VESSELS: <span style={{ color: 'var(--text-primary)' }}>--</span>
        {' | '}
        EVENTS: <span style={{ color: 'var(--text-primary)' }}>--</span>
      </span>

      <div style={{ flex: 1 }} />

      {flightsError && (
        <span style={{ fontSize: '10px', color: 'var(--accent-red)', fontFamily: 'monospace' }}>
          {flightsError}
        </span>
      )}

      <span style={{ fontSize: '10px', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
        Last updated:{' '}
        <span style={{ color: 'var(--text-primary)' }}>
          {formatTime(lastUpdated)}
        </span>
      </span>
    </footer>
  )
}

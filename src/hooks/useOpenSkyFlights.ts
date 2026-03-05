import { useEffect, useRef } from 'react'
import { useLayerStore } from '../store/useLayerStore'
import { useFlightsStore } from '../store/useFlightsStore'
import { SA_BOUNDS } from '../constants/map'
import type { Flight } from '../types/flights'

// 30s interval — conservative for anonymous OpenSky free tier
const POLL_INTERVAL = 30_000

const API_URL =
  `https://opensky-network.org/api/states/all` +
  `?lamin=${SA_BOUNDS.south}&lomin=${SA_BOUNDS.west}` +
  `&lamax=${SA_BOUNDS.north}&lomax=${SA_BOUNDS.east}`

function parseStates(raw: unknown[][]): Flight[] {
  return raw
    .filter((s) => s[5] != null && s[6] != null && s[8] === false)
    .map((s) => ({
      icao24: s[0] as string,
      callsign: ((s[1] as string) ?? '').trim() || null,
      origin_country: s[2] as string,
      longitude: s[5] as number,
      latitude: s[6] as number,
      baro_altitude: s[7] as number | null,
      on_ground: s[8] as boolean,
      velocity: s[9] as number | null,
      true_track: s[10] as number | null,
    }))
}

export function useOpenSkyFlights() {
  const isVisible = useLayerStore((s) => s.layers['live-flights'].visible)
  const { setFlights, setLoading, setError, clear } = useFlightsStore()
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const fetchFlights = async () => {
    setLoading(true)
    try {
      const res = await fetch(API_URL)
      if (!res.ok) throw new Error(`OpenSky API: HTTP ${res.status}`)
      const json = (await res.json()) as { states?: unknown[][]; time?: number }
      const flights = parseStates(json.states ?? [])
      setFlights(flights, (json.time ?? Date.now() / 1000) * 1000)
      console.log(`[OpenSky] ${flights.length} aircraft in SA airspace`)
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Unknown error'
      console.warn('[OpenSky]', msg)
      setError(msg)
    }
  }

  useEffect(() => {
    if (!isVisible) {
      if (intervalRef.current) clearInterval(intervalRef.current)
      clear()
      return
    }

    fetchFlights()
    intervalRef.current = setInterval(fetchFlights, POLL_INTERVAL)

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isVisible]) // eslint-disable-line react-hooks/exhaustive-deps
}

import { create } from 'zustand'
import type { Flight } from '../types/flights'

interface FlightsStore {
  flights: Flight[]
  lastUpdated: number | null
  loading: boolean
  error: string | null
  setFlights: (flights: Flight[], timestamp: number) => void
  setLoading: (loading: boolean) => void
  setError: (error: string | null) => void
  clear: () => void
}

export const useFlightsStore = create<FlightsStore>((set) => ({
  flights: [],
  lastUpdated: null,
  loading: false,
  error: null,
  setFlights: (flights, timestamp) =>
    set({ flights, lastUpdated: timestamp, loading: false, error: null }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error, loading: false }),
  clear: () => set({ flights: [], lastUpdated: null, error: null }),
}))

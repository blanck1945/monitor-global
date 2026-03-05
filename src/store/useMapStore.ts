import { create } from 'zustand'
import { MAP_CONFIG } from '../constants/map'

interface HoveredCoords {
  lat: number
  lng: number
}

interface MapStore {
  center: [number, number]
  zoom: number
  selectedFeature: string | null
  hoveredCoords: HoveredCoords | null
  setCenter: (center: [number, number]) => void
  setZoom: (zoom: number) => void
  setSelectedFeature: (feature: string | null) => void
  setHoveredCoords: (coords: HoveredCoords | null) => void
}

export const useMapStore = create<MapStore>((set) => ({
  center: MAP_CONFIG.center,
  zoom: MAP_CONFIG.zoom,
  selectedFeature: null,
  hoveredCoords: null,
  setCenter: (center) => set({ center }),
  setZoom: (zoom) => set({ zoom }),
  setSelectedFeature: (selectedFeature) => set({ selectedFeature }),
  setHoveredCoords: (hoveredCoords) => set({ hoveredCoords }),
}))

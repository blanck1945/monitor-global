import { create } from 'zustand'
import type { LayerId, LayerState } from '../types/layers'
import { DEFAULT_LAYER_IDS } from '../constants/layers'

interface LayerStore {
  layers: Record<LayerId, LayerState>
  toggleLayer: (id: LayerId) => void
  setOpacity: (id: LayerId, opacity: number) => void
}

const defaultLayerState = (): LayerState => ({
  visible: false,
  opacity: 1,
  loading: false,
  error: null,
})

const initialLayers = DEFAULT_LAYER_IDS.reduce(
  (acc, id) => {
    acc[id] = defaultLayerState()
    return acc
  },
  {} as Record<LayerId, LayerState>,
)

export const useLayerStore = create<LayerStore>((set) => ({
  layers: initialLayers,

  toggleLayer: (id) => {
    set((state) => {
      const next = !state.layers[id].visible
      console.log(`[LayerStore] toggle "${id}" → ${next ? 'ON' : 'OFF'}`)
      return {
        layers: {
          ...state.layers,
          [id]: { ...state.layers[id], visible: next },
        },
      }
    })
  },

  setOpacity: (id, opacity) => {
    set((state) => ({
      layers: {
        ...state.layers,
        [id]: { ...state.layers[id], opacity },
      },
    }))
  },
}))

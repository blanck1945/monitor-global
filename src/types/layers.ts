export type LayerCategory =
  | 'geopolitical'
  | 'environmental'
  | 'aviation'
  | 'maritime'
  | 'infrastructure'
  | 'financial'

export type LayerId =
  // Geopolitical
  | 'border-tensions'
  | 'armed-conflicts'
  | 'social-unrest'
  // Environmental
  | 'earthquakes'
  | 'active-fires'
  | 'weather-overlay'
  | 'deforestation'
  // Aviation
  | 'live-flights'
  | 'military-aircraft'
  // Maritime
  | 'cargo-vessels'
  | 'tankers'
  | 'fishing-fleet'
  // Infrastructure
  | 'submarine-cables'
  | 'pipelines'
  | 'military-bases'
  // Financial
  | 'currency-stress'
  | 'country-risk'

export interface LayerDef {
  id: LayerId
  name: string
  color: string
  category: LayerCategory
  icon: string
  phase: 1 | 2 | 3
}

export interface LayerState {
  visible: boolean
  opacity: number
  loading: boolean
  error: string | null
}

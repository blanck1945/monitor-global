import type { LayerCategory, LayerDef, LayerId } from '../types/layers'

export const LAYER_DEFS: LayerDef[] = [
  // Geopolitical
  { id: 'border-tensions', name: 'Border Tensions', color: '#ef4444', category: 'geopolitical', icon: '⚔', phase: 2 },
  { id: 'armed-conflicts', name: 'Armed Conflicts', color: '#dc2626', category: 'geopolitical', icon: '💥', phase: 2 },
  { id: 'social-unrest', name: 'Social Unrest / Protests', color: '#f97316', category: 'geopolitical', icon: '✊', phase: 2 },
  // Environmental
  { id: 'earthquakes', name: 'Earthquakes M2.5+', color: '#a855f7', category: 'environmental', icon: '🌍', phase: 2 },
  { id: 'active-fires', name: 'Active Fires', color: '#f97316', category: 'environmental', icon: '🔥', phase: 2 },
  { id: 'weather-overlay', name: 'Weather Overlay', color: '#38bdf8', category: 'environmental', icon: '🌦', phase: 2 },
  { id: 'deforestation', name: 'Amazon Deforestation', color: '#84cc16', category: 'environmental', icon: '🌳', phase: 2 },
  // Aviation
  { id: 'live-flights', name: 'Live Commercial Flights', color: '#38bdf8', category: 'aviation', icon: '✈', phase: 2 },
  { id: 'military-aircraft', name: 'Military Aircraft', color: '#94a3b8', category: 'aviation', icon: '🛩', phase: 3 },
  // Maritime
  { id: 'cargo-vessels', name: 'Cargo Vessels', color: '#3b82f6', category: 'maritime', icon: '🚢', phase: 2 },
  { id: 'tankers', name: 'Tankers', color: '#eab308', category: 'maritime', icon: '🛢', phase: 2 },
  { id: 'fishing-fleet', name: 'Fishing Fleet', color: '#22c55e', category: 'maritime', icon: '🎣', phase: 3 },
  // Infrastructure
  { id: 'submarine-cables', name: 'Submarine Cables', color: '#f59e0b', category: 'infrastructure', icon: '〰', phase: 2 },
  { id: 'pipelines', name: 'Oil & Gas Pipelines', color: '#78716c', category: 'infrastructure', icon: '⛽', phase: 2 },
  { id: 'military-bases', name: 'Military Bases', color: '#84cc16', category: 'infrastructure', icon: '🏛', phase: 2 },
  // Financial
  { id: 'currency-stress', name: 'Currency Stress', color: '#f43f5e', category: 'financial', icon: '💱', phase: 2 },
  { id: 'country-risk', name: 'Country Risk', color: '#fb923c', category: 'financial', icon: '📊', phase: 3 },
]

export const CATEGORY_LABELS: Record<LayerCategory, string> = {
  geopolitical: 'Geopolitical & Security',
  environmental: 'Environmental & Natural Events',
  aviation: 'Aviation (ADSB)',
  maritime: 'Maritime (AIS)',
  infrastructure: 'Infrastructure',
  financial: 'Financial',
}

export const CATEGORY_ORDER: LayerCategory[] = [
  'geopolitical',
  'environmental',
  'aviation',
  'maritime',
  'infrastructure',
  'financial',
]

export const LAYERS_BY_CATEGORY: Record<LayerCategory, LayerDef[]> = CATEGORY_ORDER.reduce(
  (acc, cat) => {
    acc[cat] = LAYER_DEFS.filter((l) => l.category === cat)
    return acc
  },
  {} as Record<LayerCategory, LayerDef[]>,
)

export const DEFAULT_LAYER_IDS: LayerId[] = LAYER_DEFS.map((l) => l.id)

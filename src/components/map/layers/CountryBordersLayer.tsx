import { useEffect, useState } from 'react'
import { GeoJSON } from 'react-leaflet'
import type { GeoJsonObject } from 'geojson'
import type { PathOptions } from 'leaflet'

export default function CountryBordersLayer() {
  const [data, setData] = useState<GeoJsonObject | null>(null)

  useEffect(() => {
    fetch('/geojson/south-america-countries.geojson')
      .then((r) => r.json())
      .then(setData)
      .catch((e) => console.warn('[CountryBordersLayer] Failed to load GeoJSON:', e))
  }, [])

  if (!data) return null

  const style: PathOptions = {
    color: '#3b82f6',
    weight: 0.8,
    opacity: 0.5,
    fillColor: 'transparent',
    fillOpacity: 0,
  }

  return <GeoJSON data={data} style={style} />
}

import { MapContainer as LeafletMap, TileLayer } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import { MAP_CONFIG } from '../../constants/map'
import CountryBordersLayer from './layers/CountryBordersLayer'
import LiveFlightsLayer from './layers/LiveFlightsLayer'
import ZoomControl from './controls/ZoomControl'
import CoordinatesDisplay from './controls/CoordinatesDisplay'

export default function MapContainer() {
  return (
    <div style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
      <LeafletMap
        center={MAP_CONFIG.center}
        zoom={MAP_CONFIG.zoom}
        minZoom={MAP_CONFIG.minZoom}
        maxZoom={MAP_CONFIG.maxZoom}
        zoomControl={false}
        attributionControl={false}
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer url={MAP_CONFIG.tileUrl} attribution={MAP_CONFIG.attribution} />
        <CountryBordersLayer />
        <LiveFlightsLayer />
        <ZoomControl />
        <CoordinatesDisplay />
      </LeafletMap>
    </div>
  )
}

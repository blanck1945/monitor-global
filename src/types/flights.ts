export interface Flight {
  icao24: string
  callsign: string | null
  origin_country: string
  longitude: number
  latitude: number
  baro_altitude: number | null
  on_ground: boolean
  velocity: number | null
  true_track: number | null
}

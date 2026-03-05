import { useState } from 'react'
import Navbar from './Navbar'
import Sidebar from '../sidebar/Sidebar'
import MapContainer from '../map/MapContainer'
import StatusBar from '../hud/StatusBar'

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        width: '100vw',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
      }}
    >
      <Navbar />

      <div style={{ display: 'flex', flex: 1, overflow: 'hidden', position: 'relative' }}>
        <Sidebar open={sidebarOpen} onToggle={() => setSidebarOpen((o) => !o)} />
        <MapContainer />
      </div>

      <StatusBar />
    </div>
  )
}

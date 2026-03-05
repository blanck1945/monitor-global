import { useMap } from 'react-leaflet'

export default function ZoomControl() {
  const map = useMap()

  return (
    <div
      style={{
        position: 'absolute',
        bottom: '40px',
        left: '10px',
        zIndex: 1000,
        display: 'flex',
        flexDirection: 'column',
        gap: '2px',
      }}
    >
      <button
        onClick={() => map.zoomIn()}
        style={btnStyle}
        title="Zoom in"
      >
        +
      </button>
      <button
        onClick={() => map.zoomOut()}
        style={btnStyle}
        title="Zoom out"
      >
        −
      </button>
    </div>
  )
}

const btnStyle: React.CSSProperties = {
  width: '28px',
  height: '28px',
  background: 'var(--bg-secondary)',
  border: '1px solid var(--border)',
  borderRadius: '4px',
  color: 'var(--text-primary)',
  fontSize: '16px',
  fontWeight: 400,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  lineHeight: 1,
}

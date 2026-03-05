import { useState } from 'react'
import type { LayerCategory, LayerDef } from '../../types/layers'
import { CATEGORY_LABELS } from '../../constants/layers'
import LayerToggle from './LayerToggle'

interface Props {
  category: LayerCategory
  layers: LayerDef[]
}

export default function LayerGroup({ category, layers }: Props) {
  const [open, setOpen] = useState(true)

  return (
    <div style={{ borderBottom: '1px solid var(--border)' }}>
      {/* Header */}
      <button
        onClick={() => setOpen((o) => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          width: '100%',
          padding: '8px 12px',
          background: 'transparent',
          border: 'none',
          cursor: 'pointer',
          color: 'var(--text-secondary)',
          fontSize: '10px',
          fontWeight: 600,
          letterSpacing: '0.1em',
          textTransform: 'uppercase',
        }}
      >
        <span>{CATEGORY_LABELS[category]}</span>
        <svg
          width="12"
          height="12"
          viewBox="0 0 12 12"
          fill="none"
          style={{ transform: open ? 'rotate(0deg)' : 'rotate(-90deg)', transition: 'transform 0.15s ease' }}
        >
          <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>

      {/* Layer list */}
      {open && (
        <div style={{ padding: '4px 8px 8px' }}>
          {layers.map((layer) => (
            <LayerToggle key={layer.id} layer={layer} />
          ))}
        </div>
      )}
    </div>
  )
}

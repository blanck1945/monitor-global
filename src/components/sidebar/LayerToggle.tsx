import type { LayerDef } from '../../types/layers'
import { useLayerStore } from '../../store/useLayerStore'

interface Props {
  layer: LayerDef
}

export default function LayerToggle({ layer }: Props) {
  const layerState = useLayerStore((s) => s.layers[layer.id])
  const toggleLayer = useLayerStore((s) => s.toggleLayer)
  const isActive = layerState.visible

  return (
    <button
      onClick={() => toggleLayer(layer.id)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        width: '100%',
        padding: '6px 8px',
        borderRadius: '4px',
        background: isActive ? `${layer.color}18` : 'transparent',
        border: `1px solid ${isActive ? layer.color + '40' : 'transparent'}`,
        cursor: 'pointer',
        transition: 'all 0.15s ease',
        textAlign: 'left',
      }}
    >
      {/* Toggle switch */}
      <div
        style={{
          width: '28px',
          height: '15px',
          borderRadius: '8px',
          background: isActive ? layer.color : 'var(--bg-tertiary)',
          border: `1px solid ${isActive ? layer.color : 'var(--border)'}`,
          position: 'relative',
          flexShrink: 0,
          transition: 'all 0.15s ease',
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: '1px',
            left: isActive ? '14px' : '1px',
            width: '11px',
            height: '11px',
            borderRadius: '50%',
            background: isActive ? '#fff' : 'var(--text-secondary)',
            transition: 'left 0.15s ease',
          }}
        />
      </div>

      {/* Color dot */}
      <span
        style={{
          width: '7px',
          height: '7px',
          borderRadius: '50%',
          background: isActive ? layer.color : '#4b5563',
          flexShrink: 0,
          transition: 'background 0.15s ease',
        }}
      />

      {/* Name */}
      <span
        style={{
          fontSize: '12px',
          color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
          fontWeight: isActive ? 500 : 400,
          flex: 1,
          transition: 'color 0.15s ease',
        }}
      >
        {layer.name}
      </span>

      {/* Phase badge */}
      {layer.phase > 1 && (
        <span
          style={{
            fontSize: '9px',
            color: '#4b5563',
            background: 'var(--bg-primary)',
            border: '1px solid var(--border)',
            borderRadius: '3px',
            padding: '1px 4px',
            letterSpacing: '0.04em',
            flexShrink: 0,
          }}
        >
          P{layer.phase}
        </span>
      )}
    </button>
  )
}

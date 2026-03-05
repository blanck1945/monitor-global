export default function LegendPanel() {
  return (
    <div
      style={{
        padding: '12px',
        borderTop: '1px solid var(--border)',
        background: 'var(--bg-primary)',
      }}
    >
      <p
        style={{
          fontSize: '10px',
          color: '#374151',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          fontWeight: 600,
          marginBottom: '6px',
        }}
      >
        Legend
      </p>
      <p style={{ fontSize: '11px', color: '#374151' }}>Available in Phase 2</p>
    </div>
  )
}

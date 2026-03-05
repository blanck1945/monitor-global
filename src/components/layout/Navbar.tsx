import ClockWidget from '../hud/ClockWidget'

export default function Navbar() {
  return (
    <header
      style={{
        height: '48px',
        background: 'var(--bg-secondary)',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        padding: '0 16px',
        gap: '16px',
        flexShrink: 0,
        zIndex: 50,
        position: 'relative',
      }}
    >
      {/* Logo */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <circle cx="10" cy="10" r="8" stroke="var(--accent-blue)" strokeWidth="1.5" />
          <path d="M10 2 Q14 6 10 10 Q6 14 10 18" stroke="var(--accent-blue)" strokeWidth="1" fill="none" />
          <path d="M2 10 Q6 6 10 10 Q14 14 18 10" stroke="var(--accent-blue)" strokeWidth="1" fill="none" />
        </svg>
        <span
          style={{
            fontSize: '15px',
            fontWeight: 700,
            letterSpacing: '0.15em',
            color: 'var(--accent-blue)',
            textTransform: 'uppercase',
          }}
        >
          Monitor SA
        </span>
      </div>

      {/* Separator */}
      <div style={{ width: '1px', height: '20px', background: 'var(--border)' }} />

      {/* Live pill */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span
          style={{
            width: '7px',
            height: '7px',
            borderRadius: '50%',
            background: 'var(--accent-red)',
            display: 'block',
            boxShadow: '0 0 6px var(--accent-red)',
            animation: 'pulse 2s ease-in-out infinite',
          }}
        />
        <span style={{ fontSize: '11px', color: 'var(--accent-red)', fontWeight: 600, letterSpacing: '0.08em' }}>
          LIVE
        </span>
      </div>

      {/* Phase badge */}
      <span
        style={{
          fontSize: '10px',
          color: 'var(--text-secondary)',
          background: 'var(--bg-tertiary)',
          border: '1px solid var(--border)',
          borderRadius: '4px',
          padding: '2px 6px',
          letterSpacing: '0.05em',
        }}
      >
        PHASE 1 — SKELETON
      </span>

      {/* Spacer */}
      <div style={{ flex: 1 }} />

      {/* Clock */}
      <ClockWidget />

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </header>
  )
}

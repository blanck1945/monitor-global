import { useEffect, useState } from 'react'

export default function ClockWidget() {
  const [time, setTime] = useState(() => getUTC())

  useEffect(() => {
    const id = setInterval(() => setTime(getUTC()), 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <span style={{ color: 'var(--text-secondary)', fontSize: '12px', fontFamily: 'monospace', letterSpacing: '0.05em' }}>
      {time} UTC
    </span>
  )
}

function getUTC() {
  return new Date().toISOString().slice(11, 19)
}

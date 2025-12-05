import React, { useMemo } from 'react'

const timeOfDay = () => {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 18) return 'afternoon'
  return 'evening'
}

export default function Greeting({ username, onChange }) {
  const part = useMemo(() => timeOfDay(), [])

  return (
    <div>
      <h1 className="fade-in">Good {part}, {username}! 👋</h1>
      <p className="muted">Welcome to my portfolio. Use the tabs to explore.</p>
      <div style={{display:'flex', gap:'.5rem', marginTop:'.75rem'}}>
        <input
          className="input"
          aria-label="Your name"
          placeholder="Update your name…"
          value={username}
          onChange={e => onChange(e.target.value)}
          style={{maxWidth:'280px'}}
        />
        <span className="badge">Saved automatically</span>
      </div>
    </div>
  )
}

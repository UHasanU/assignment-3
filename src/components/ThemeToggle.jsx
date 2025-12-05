import React, { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => {
    const v = localStorage.getItem('theme')
    return v ? v === 'dark' : true
  })

  useEffect(() => {
    localStorage.setItem('theme', dark ? 'dark' : 'light')
    document.documentElement.style.setProperty('--bg', dark ? '#0b0c0f' : '#ffffff')
    document.documentElement.style.setProperty('--bg-soft', dark ? '#13151a' : '#f8fafc')
    document.documentElement.style.setProperty('--text', dark ? '#f3f4f6' : '#111827')
    document.documentElement.style.setProperty('--card', dark ? '#0f1115' : '#ffffff')
    document.documentElement.style.setProperty('--muted', dark ? '#cbd5e1' : '#6b7280')
    document.documentElement.style.setProperty('--border', dark ? '#1f2937' : '#e5e7eb')
  }, [dark])

  return (
    <button
      className="tab-btn"
      aria-pressed={dark}
      title="Toggle theme"
      onClick={() => setDark(v => !v)}>
      {dark ? '🌙 Dark' : '☀️ Light'}
    </button>
  )
}

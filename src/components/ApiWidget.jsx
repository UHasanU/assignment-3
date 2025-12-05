import React, { useEffect, useState } from 'react'

export default function ApiWidget() {
  const [quote, setQuote] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function load() {
    setLoading(true); setError(null)
    try {
      // Try Quotable first
      const r = await fetch('https://api.quotable.io/random', { cache: 'no-store' })
      if (!r.ok) throw new Error('Failed to fetch quote')
      const j = await r.json()
      setQuote({ text: j.content, author: j.author })
    } catch (e) {
      // Fallback to Advice Slip
      try {
        const r2 = await fetch('https://api.adviceslip.com/advice', { cache: 'no-store' })
        if (!r2.ok) throw new Error('Failed to fetch advice')
        const j2 = await r2.json()
        setQuote({ text: j2.slip?.advice || 'Keep learning and building!', author: 'Advice' })
      } catch (e2) {
        setError('Unable to load inspirational quote. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  return (
    <div className="card">
      <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <h3 style={{margin:'0 0 .25rem 0'}}>Daily Inspiration</h3>
        <button className="tab-btn" onClick={load} disabled={loading}>
          {loading ? <span className="spin">⏳</span> : 'Refresh'}
        </button>
      </div>
      {loading && <p role="status">Loading…</p>}
      {error && (
        <div role="alert" style={{color:'var(--danger)'}}>
          {error}
        </div>
      )}
      {!loading && !error && quote && (
        <blockquote className="fade-in" style={{margin:'0', fontSize:'1.05rem'}}>
          “{quote.text}”
          <footer style={{marginTop:'.35rem', color:'var(--muted)'}}>— {quote.author}</footer>
        </blockquote>
      )}
    </div>
  )
}

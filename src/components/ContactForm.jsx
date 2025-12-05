import React, { useState, useContext } from 'react'
import { ViewerContext } from '../App.jsx'

const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)

export default function ContactForm() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [msg, setMsg] = useState('')
  const [honey, setHoney] = useState('') // Honeypot
  const [sent, setSent] = useState(false)
  const [sending, setSending] = useState(false)
  const [errors, setErrors] = useState({})

  const { viewerMode } = useContext(ViewerContext)

  function validate() {
    const errs = {}
    if (!name.trim()) errs.name = 'Please enter your name.'
    if (!emailOk(email)) errs.email = 'Please enter a valid email address.'
    if (msg.trim().length < 10) errs.msg = 'Message must be at least 10 characters.'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  async function submit(e) {
    e.preventDefault()
    if (honey) {
      // Spam detected. Fake success.
      setSent(true)
      return
    }
    if (!validate()) return

    setSending(true)
    // Simulate network delay
    await new Promise(r => setTimeout(r, 1000))

    const payload = { name, email, msg, at: new Date().toISOString(), type: viewerMode }
    try {
      const key = 'contactSubmissions'
      const list = JSON.parse(localStorage.getItem(key) || '[]')
      list.push(payload)
      localStorage.setItem(key, JSON.stringify(list))
      setSent(true)
      setName(''); setEmail(''); setMsg('')
      setErrors({})
    } catch (e) {
      alert('Unable to save your message locally. You can email me directly.')
    } finally {
      setSending(false)
    }
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <h2 style={{ marginTop: 0 }}>Contact</h2>
        {viewerMode === 'recruiter' && <span className="badge" style={{ color: 'var(--accent)' }}>Priority Channel</span>}
      </div>

      <form onSubmit={submit} noValidate>
        {/* Honeypot field - hidden from users */}
        <div style={{ opacity: 0, position: 'absolute', top: 0, left: 0, height: 0, width: 0, zIndex: -1 }}>
          <input tabIndex={-1} autoComplete="off" value={honey} onChange={e => setHoney(e.target.value)} />
        </div>

        <div className="row">
          <div className="col-6">
            <label>
              <span>Name</span>
              <input className="input" value={name} onChange={e => setName(e.target.value)} aria-invalid={!!errors.name} />
            </label>
            {errors.name && <p role="alert" style={{ color: 'var(--danger)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{errors.name}</p>}
          </div>
          <div className="col-6">
            <label>
              <span>Email</span>
              <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} aria-invalid={!!errors.email} />
            </label>
            {errors.email && <p role="alert" style={{ color: 'var(--danger)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{errors.email}</p>}
          </div>
          <div className="col-12">
            <label>
              <span>Message</span>
              <textarea className="textarea" rows="4" value={msg} onChange={e => setMsg(e.target.value)} aria-invalid={!!errors.msg} />
            </label>
            {errors.msg && <p role="alert" style={{ color: 'var(--danger)', fontSize: '0.9rem', marginTop: '0.25rem' }}>{errors.msg}</p>}
          </div>
          <div className="col-12" style={{ display: 'flex', gap: '.5rem', alignItems: 'center' }}>
            <button className="button" type="submit" disabled={sending}>
              {sending ? <span className="spin">⏳</span> : 'Send Message'}
            </button>
            {sent && <span className="fade-in" role="status" style={{ color: 'var(--accent-2)' }}>✅ Message sent!</span>}
          </div>
        </div>
      </form>
    </div>
  )
}

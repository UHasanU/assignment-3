import React, { useEffect, useMemo, useState, useContext } from 'react'
import data from '../data/projects.json'
import personal from '../data/personal.json'
import GitHubRepos from './GitHubRepos.jsx'
import { ViewerContext } from '../App.jsx'

function ProjectCard({ p }) {
  const [open, setOpen] = useState(false)
  const { viewerMode } = useContext(ViewerContext)

  return (
    <div className="card fade-in" style={{ marginBottom: '.75rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '.5rem' }}>
        <div>
          <h3 style={{ margin: '0 0 .25rem 0' }}>
            {p.title}
            {viewerMode === 'recruiter' && <span style={{ fontSize: '0.7em', color: 'var(--primary)', marginLeft: '0.5rem' }}>(Technical Review)</span>}
          </h3>
          <div style={{ display: 'flex', gap: '.5rem', flexWrap: 'wrap' }}>
            <span className="badge">{p.category}</span>
            {p.tags?.map(t => <span key={t} className="badge">#{t}</span>)}
            <span className="badge">{new Date(p.date).toLocaleDateString()}</span>
          </div>
        </div>
        <button className="tab-btn" onClick={() => setOpen(v => !v)} aria-expanded={open} aria-controls={`details-${p.id}`}>
          {open ? 'Hide' : 'Details'}
        </button>
      </div>
      <div id={`details-${p.id}`} className={['collapsible', open ? 'open' : ''].join(' ')}>
        <div style={{ paddingTop: '.5rem' }} aria-live="polite">
          <p>{p.description}</p>
          {viewerMode === 'recruiter' && (
            <div style={{ marginTop: '0.5rem', padding: '0.5rem', background: 'var(--bg-secondary)', borderRadius: '4px' }}>
              <strong>Technical Note for Recruiter:</strong>
              <p style={{ margin: 0, fontSize: '0.9em' }}>This project demonstrates proficiency in {p.tags?.join(', ') || 'modern web development'}. Code efficiency and maintainability were key priorities.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  const [q, setQ] = useState('')
  const [category, setCategory] = useState('All')
  const [sort, setSort] = useState('date-desc')

  const categories = useMemo(() => ['All', ...Array.from(new Set(data.map(d => d.category)))], [])

  const filtered = useMemo(() => {
    let arr = data.filter(p => {
      const matchQ = [p.title, p.description, ...(p.tags || [])].join(' ').toLowerCase().includes(q.toLowerCase())
      const matchCat = category === 'All' ? true : p.category === category
      return matchQ && matchCat
    })
    arr.sort((a, b) => {
      if (sort === 'date-desc') return new Date(b.date) - new Date(a.date)
      if (sort === 'date-asc') return new Date(a.date) - new Date(b.date)
      if (sort === 'title-asc') return a.title.localeCompare(b.title)
      if (sort === 'title-desc') return b.title.localeCompare(a.title)
      return 0
    })
    return arr
  }, [q, category, sort])

  // Extract username from GitHub link if possible
  const githubUsername = useMemo(() => {
    try {
      const url = new URL(personal.links?.github || '')
      // pathname /username or /username/
      return url.pathname.replace(/^\/|\/$/g, '')
    } catch (e) {
      return 'UHasanU' // Fallback
    }
  }, [])

  return (
    <div>
      <h2 style={{ marginTop: 0 }}>Projects</h2>

      {/* GitHub Integration Section */}
      <GitHubRepos username={githubUsername} />

      <hr style={{ margin: '2rem 0', opacity: 0.2 }} />

      <h3 style={{ marginBottom: '1rem' }}>Featured Projects (Manual)</h3>

      <div className="card" style={{ marginBottom: '.75rem', padding: '.75rem' }}>
        <div className="filters" style={{ display: 'flex', flexWrap: 'wrap', gap: '.5rem', alignItems: 'center' }}>
          <input
            className="input"
            placeholder="Search projects…"
            value={q}
            onChange={e => setQ(e.target.value)}
            aria-label="Search projects"
            style={{ flex: '1 1 320px', minWidth: '240px' }}
          />
          <select
            className="select"
            value={category}
            onChange={e => setCategory(e.target.value)}
            aria-label="Filter by category"
            style={{ flex: '0 0 auto', width: 'auto', minWidth: 'max(12rem, 20ch)' }}
          >
            {categories.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select
            className="select"
            value={sort}
            onChange={e => setSort(e.target.value)}
            aria-label="Sort projects"
            style={{ flex: '0 0 auto', width: 'auto', minWidth: 'max(12rem, 18ch)' }}
          >
            <option value="date-desc">Newest first</option>
            <option value="date-asc">Oldest first</option>
            <option value="title-asc">Title A→Z</option>
            <option value="title-desc">Title Z→A</option>
          </select>
        </div>
      </div>

      {filtered.length === 0 && (
        <div className="card" role="status">No projects found.</div>
      )}

      {filtered.map(p => <ProjectCard key={p.id} p={p} />)}
    </div>
  )
}

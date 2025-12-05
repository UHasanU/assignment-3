import React from 'react'
import personal from '../data/personal.json'

export default function AboutContent() {
  const hasAbout = Array.isArray(personal.about) && personal.about.length > 0
  const hasSkills = Array.isArray(personal.skills) && personal.skills.length > 0
  const hasLinks = personal.links && Object.keys(personal.links).length > 0

  return (
    <div className="card" style={{marginTop:'.75rem'}}>
      {hasAbout && (
        <div style={{marginBottom:'.75rem'}}>
          <h3 style={{marginTop:0}}>About</h3>
          {personal.about.map((p, i) => <p key={i}>{p}</p>)}
        </div>
      )}

      {hasSkills && (
        <div style={{marginBottom:'.75rem'}}>
          <h3>Skills</h3>
          <div style={{display:'flex', flexWrap:'wrap', gap:'.35rem'}}>
            {personal.skills.map((s, i) => <span key={i} className="badge">{s}</span>)}
          </div>
        </div>
      )}

      {hasLinks && (
        <div>
          <h3>Links</h3>
          <div style={{display:'flex', flexWrap:'wrap', gap:'.5rem'}}>
            {personal.links.email && <a className="tab-btn" href={`mailto:${personal.links.email}`}>Email</a>}
            {personal.links.github && <a className="tab-btn" href={personal.links.github} target="_blank" rel="noreferrer">GitHub</a>}
            {personal.links.linkedin && <a className="tab-btn" href={personal.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
            {personal.links.website && <a className="tab-btn" href={personal.links.website} target="_blank" rel="noreferrer">Website</a>}
          </div>
        </div>
      )}
    </div>
  )
}

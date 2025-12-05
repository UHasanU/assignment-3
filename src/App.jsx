import React, { useEffect, useMemo, useState, Suspense, lazy } from 'react'
import Header from './components/Header.jsx'
import personal from './data/personal.json'
import AboutContent from './components/AboutContent.jsx'
import Greeting from './components/Greeting.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import ApiWidget from './components/ApiWidget.jsx'
const Projects = lazy(() => import('./components/Projects.jsx'))
import ContactForm from './components/ContactForm.jsx'

const TABS = ['About', 'Projects', 'Contact']

export const ViewerContext = React.createContext()

export default function App() {
  const [active, setActive] = useState(() => {
    return localStorage.getItem('activeTab') || 'About'
  })
  const [username, setUsername] = useState(() => localStorage.getItem('username') || (personal.name || 'Friend'))
  const [viewerMode, setViewerMode] = useState('visitor') // 'visitor' or 'recruiter'

  useEffect(() => {
    localStorage.setItem('activeTab', active)
  }, [active])

  useEffect(() => {
    localStorage.setItem('username', username)
  }, [username])

  return (
    <ViewerContext.Provider value={{ viewerMode, setViewerMode }}>
      <div>
        <Header>
          <div className="brand">{personal.name || 'My React Portfolio'}</div>
          <nav className="nav" role="tablist" aria-label="Sections">
            {TABS.map(tab => (
              <button
                key={tab}
                className={['tab-btn', active === tab ? 'active' : ''].join(' ')}
                role="tab"
                aria-selected={active === tab}
                aria-controls={`panel-${tab}`}
                onClick={() => setActive(tab)}>
                {tab}
              </button>
            ))}
          </nav>
          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <select
              value={viewerMode}
              onChange={(e) => setViewerMode(e.target.value)}
              className="select"
              style={{ padding: '0.25rem', fontSize: '0.8rem' }}
              aria-label="Viewer Mode"
            >
              <option value="visitor">Visitor</option>
              <option value="recruiter">Recruiter</option>
            </select>
            <ThemeToggle />
          </div>
        </Header>

        <main className="container">
          <section className="card fade-in col-12" id="panel-About" role="tabpanel" hidden={active !== 'About'}>
            <Greeting username={username} onChange={setUsername} />
            <div className="row" style={{ marginTop: '1rem' }}>
              <div className="col-12">
                <ApiWidget />
              </div>
            </div>
            <AboutContent />
          </section>

          <section className="card fade-in" id="panel-Projects" role="tabpanel" hidden={active !== 'Projects'}>
            <Suspense fallback={<div className="fade-in"><span className="spin">⏳</span> Loading projects…</div>}>
              <Projects />
            </Suspense>
          </section>

          <section className="card fade-in" id="panel-Contact" role="tabpanel" hidden={active !== 'Contact'}>
            <ContactForm />
          </section>
        </main>
      </div>
    </ViewerContext.Provider>
  )
}

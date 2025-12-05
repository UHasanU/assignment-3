import React, { useEffect, useState } from 'react'

export default function GitHubRepos({ username }) {
    const [repos, setRepos] = useState([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState(null)

    useEffect(() => {
        if (!username) return

        async function fetchRepos() {
            setLoading(true)
            setError(null)
            try {
                // Fetch 6 most recently updated public repos
                const res = await fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`)
                if (!res.ok) {
                    if (res.status === 403) throw new Error('API rate limit exceeded. Please try again later.')
                    if (res.status === 404) throw new Error('GitHub user not found.')
                    throw new Error('Failed to fetch repositories.')
                }
                const data = await res.json()
                setRepos(data)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }
        }

        fetchRepos()
    }, [username])

    if (!username) return null

    return (
        <div className="github-section">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
                <h3 style={{ margin: 0 }}>Latest from GitHub</h3>
                <span className="badge" style={{ backgroundColor: '#24292e', color: 'white' }}>Live</span>
            </div>

            {loading && <p className="fade-in">Loading repositories from GitHub...</p>}

            {error && (
                <div className="card" style={{ borderLeft: '4px solid var(--danger)' }}>
                    <p style={{ margin: 0 }}>⚠️ {error}</p>
                </div>
            )}

            {!loading && !error && repos.length === 0 && (
                <p>No public repositories found.</p>
            )}

            <div className="grid-repos" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1rem' }}>
                {repos.map(repo => (
                    <div key={repo.id} className="card fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                        <div style={{ marginBottom: '0.5rem' }}>
                            <h4 style={{ margin: '0 0 0.25rem 0' }}>
                                <a href={repo.html_url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: 'var(--primary)' }}>
                                    {repo.name}
                                </a>
                            </h4>
                            <span style={{ fontSize: '0.8rem', color: 'var(--muted)' }}>
                                Updated: {new Date(repo.updated_at).toLocaleDateString()}
                            </span>
                        </div>

                        <p style={{ fontSize: '0.9rem', flex: 1, marginBottom: '1rem' }}>
                            {repo.description || 'No description provided.'}
                        </p>

                        <div style={{ display: 'flex', gap: '0.5rem', fontSize: '0.8rem', flexWrap: 'wrap' }}>
                            {repo.language && <span className="badge">{repo.language}</span>}
                            <span className="badge">⭐ {repo.stargazers_count}</span>
                            <span className="badge">🍴 {repo.forks_count}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

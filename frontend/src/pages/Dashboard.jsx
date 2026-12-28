import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { getStats } from '../api'
import { STATUSES } from '../constants'
export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [error, setError] = useState('')
  useEffect(() => {
    getStats().then(setStats).catch((err) => setError(err.message))
  }, [])
  if (error) return <main className="container"><p className="error">{error}</p></main>
  if (!stats) return <main className="container"><p>Loading...</p></main>
  return (
    <main className="container">
      <h1>Dashboard</h1>
      <section className="summary">
        <p><strong>{stats.total}</strong> jobs tracked</p>
        <div className="bar" aria-hidden="true">
          {STATUSES.map((s) => (
            <span key={s} className={s} style={{ flexGrow: stats.by_status[s] }} />
          ))}
        </div>
      </section>
      <div className="stats">
        {STATUSES.map((s) => (
          <Link key={s} to={`/jobs?status=${s}`} className={`stat ${s}`}>
            <strong>{stats.by_status[s]}</strong>
            <span>{s}</span>
          </Link>
        ))}
      </div>
      <h2>Recently added</h2>
      {stats.recent.length === 0 ? (
        <p className="empty">Nothing yet. <Link to="/new">Add your first job.</Link></p>
      ) : (
        <ul className="recent">
          {stats.recent.map((job) => (
            <li key={job.id} className={job.status}>
              <div>
                <strong>{job.role}</strong>
                <span>{job.company}</span>
              </div>
              <em>{job.status}</em>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
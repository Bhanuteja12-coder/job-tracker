import { useState } from 'react'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { login } from '../api'
export default function Login({ user, onLogin }) {
  const location = useLocation()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [saving, setSaving] = useState(false)
  // Once logged in, go where the user wanted to go
  if (user) return <Navigate to={location.state?.from || '/dashboard'} replace />
  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setSaving(true)
    try {
      onLogin(await login({ username, password }))
    } catch (err) {
      setError(err.data?.detail || 'Could not log in. Is the server running?')
      setSaving(false)
    }
  }
  return (
    <main className="container narrow">
      <form className="card form" onSubmit={handleSubmit}>
        <h2>Log in</h2>
        {error && <p className="error">{error}</p>}
        <label>
          Username
          <input value={username} autoComplete="username" required
            onChange={(e) => setUsername(e.target.value)} />
        </label>
        <label>
          Password
          <input type="password" value={password} required
            autoComplete="current-password"
            onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit" disabled={saving}>
          {saving ? 'Logging in...' : 'Log in'}
        </button>
        <p>New here? <Link to="/register">Create an account</Link></p>
      </form>
    </main>
  )
}
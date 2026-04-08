import { useState } from 'react'
import { useNavigate, useLocation, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import './Login.css'

export default function Login() {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  // If user came from a protected route, redirect back after login
  const from = location.state?.from?.pathname || '/dashboard'

  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  // If already logged in, redirect
  if (user) {
    navigate(from, { replace: true })
    return null
  }

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.username.trim() || !form.password.trim()) {
      setError('Please enter both username and password.')
      return
    }
    // Demo: any non-empty credentials work
    if (form.password.length < 4) {
      setError('Password must be at least 4 characters.')
      return
    }
    setLoading(true)
    // Simulate async login
    setTimeout(() => {
      login(form.username)
      navigate(from, { replace: true }) // Navigate back to where user came from
    }, 800)
  }

  return (
    <div className="login-wrapper">
      <div className="login-card fade-up">
        <div className="login-header">
          <div className="login-logo">⬡</div>
          <h2>Welcome back</h2>
          <p>Login to access your Dashboard</p>
        </div>

        {/* Demo hint */}
        <div className="demo-hint">
          <span>🔑</span>
          <span>Demo: any username + 4+ char password works</span>
        </div>

        <form onSubmit={handleSubmit} noValidate>
          <div className="form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              placeholder="e.g. golu"
              value={form.username}
              onChange={handleChange}
              autoFocus
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              placeholder="Min 4 characters"
              value={form.password}
              onChange={handleChange}
            />
          </div>

          {error && <div className="login-error">{error}</div>}

          <button type="submit" className="btn btn-primary login-btn" disabled={loading}>
            {loading ? 'Logging in…' : 'Login →'}
          </button>
        </form>

        <div className="login-footer">
          <Link to="/" className="back-link">← Back to Home</Link>
        </div>

        {/* Routing concept note */}
        <div className="routing-note">
          <strong>🧭 Routing concepts here:</strong>
          <ul>
            <li><code>useLocation()</code> — reads where user came from</li>
            <li><code>navigate(from, replace)</code> — redirect after login</li>
            <li>Protected route sends <code>state.from</code> on redirect</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    setTimeout(() => {
      const ok = login(email, password)
      if (ok) {
        navigate(from, { replace: true })
      } else {
        setError('Invalid credentials. Please check your email and password.')
      }
      setLoading(false)
    }, 400)
  }

  return (
    <div className="auth-page">
      <div className="card auth-card elevated-card">
        <span className="eyebrow">Secure Access</span>
        <h2>Welcome back</h2>
        <p>Sign in to manage registrations, owners, and insurance records.</p>

        <div className="credentials-hint">
          Demo credentials: <strong>test@gmail.com</strong> / <strong>Password!234</strong>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="test@gmail.com"
              required
              className={error ? 'error' : ''}
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className={error ? 'error' : ''}
            />
          </div>

          {error && (
            <div style={{ background: '#fee2e2', color: '#b91c1c', padding: '0.65rem 0.75rem', borderRadius: '6px', fontSize: '0.88rem' }}>
              {error}
            </div>
          )}

          <button className="btn btn-primary" type="submit" disabled={loading} style={{ width: '100%', justifyContent: 'center' }}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}

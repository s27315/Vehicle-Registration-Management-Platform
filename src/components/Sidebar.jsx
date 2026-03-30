import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Sidebar() {
  const { isAuthenticated, logout, user } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/')
  }

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="sidebar-logo-mark">VR</div>
        <div>
          <div className="sidebar-logo">VRM Platform</div>
          <div className="sidebar-tagline">Registration control center</div>
        </div>
      </div>

      <nav>
        <NavLink to="/" end>Home</NavLink>
        {isAuthenticated && (
          <>
            <NavLink to="/dashboard">Dashboard</NavLink>
            <NavLink to="/vehicle/new">Register Vehicle</NavLink>
          </>
        )}
      </nav>

      <div className="sidebar-footer">
        {isAuthenticated ? (
          <>
            <div className="sidebar-user-label">Signed in as</div>
            <div style={{ fontSize: '0.88rem', color: '#e2e8f0', marginBottom: '0.75rem' }}>{user?.email}</div>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </div>
    </aside>
  )
}

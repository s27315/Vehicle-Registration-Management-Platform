import { createContext, useContext, useState } from 'react'

const AuthContext = createContext(null)

const MOCK_EMAIL = 'test@gmail.com'
const MOCK_PASSWORD = 'Password!234'
const SESSION_KEY = 'vrm_session'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem(SESSION_KEY)
    return saved ? JSON.parse(saved) : null
  })

  function login(email, password) {
    if (email === MOCK_EMAIL && password === MOCK_PASSWORD) {
      const userData = { email }
      localStorage.setItem(SESSION_KEY, JSON.stringify(userData))
      setUser(userData)
      return true
    }
    return false
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}

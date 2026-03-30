import { Routes, Route, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import ProtectedRoute from './components/ProtectedRoute'
import Home from './pages/Home'
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import VehicleNew from './pages/vehicle/VehicleNew'
import VehicleEdit from './pages/vehicle/VehicleEdit'
import VehicleDetails from './pages/vehicle/VehicleDetails'
import { useAuth } from './context/AuthContext'

function Layout({ children }) {
  return (
    <div className="layout">
      <Sidebar />
      <main className="main">{children}</main>
    </div>
  )
}

export default function App() {
  const { isAuthenticated } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={isAuthenticated ? <Navigate to="/dashboard" replace /> : <Login />} />
      <Route path="/" element={<Layout><Home /></Layout>} />
      <Route path="/dashboard" element={
        <ProtectedRoute><Layout><Dashboard /></Layout></ProtectedRoute>
      } />
      <Route path="/vehicle/new" element={
        <ProtectedRoute><Layout><VehicleNew /></Layout></ProtectedRoute>
      } />
      <Route path="/vehicle/:id" element={
        <ProtectedRoute><Layout><VehicleDetails /></Layout></ProtectedRoute>
      } />
      <Route path="/vehicle/:id/edit" element={
        <ProtectedRoute><Layout><VehicleEdit /></Layout></ProtectedRoute>
      } />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

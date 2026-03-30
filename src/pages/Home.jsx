import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { vehicleApi, useApiMode } from '../services/api'
import { useAuth } from '../context/AuthContext'
import StatusBadge from '../components/StatusBadge'

export default function Home() {
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()
  const apiMode = useApiMode()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ['vehicles'],
    queryFn: vehicleApi.getAll,
  })

  const vehicles = Array.isArray(data) ? data : data?.data ?? data?.vehicles ?? []
  const filteredVehicles = useMemo(() => {
    const searchValue = search.trim().toLowerCase()

    return vehicles.filter((vehicle) => {
      const matchesSearch = !searchValue || [
        vehicle.manufacture,
        vehicle.model,
        vehicle.vehicleType,
        vehicle.plateNumber,
        vehicle.registration?.plateNumber,
      ].some(value => String(value || '').toLowerCase().includes(searchValue))

      const matchesStatus = statusFilter === 'ALL' || vehicle.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [vehicles, search, statusFilter])

  const activeCount = vehicles.filter(v => ['ACTIVE', 'NEW'].includes(v.status)).length
  const typeCount = new Set(vehicles.map(v => v.vehicleType).filter(Boolean)).size

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Vehicle Registry</span>
          <h1>Registered Vehicles</h1>
          <p className="page-subtitle">Track registered vehicles, ownership, and status from one clean workspace.</p>
        </div>
        {isAuthenticated ? (
          <button className="btn btn-primary" onClick={() => navigate('/vehicle/new')}>
            Register Vehicle
          </button>
        ) : (
          <button className="btn btn-outline" onClick={() => navigate('/login')}>
            Admin Login
          </button>
        )}
      </div>

      {apiMode === 'demo' && (
        <div className="status-banner">
          <strong>Demo mode is active.</strong> The deployed API is currently unavailable, so the UI is using local sample data and local edits.
        </div>
      )}

      <div className="hero-panel">
        <div>
          <span className="eyebrow">Overview</span>
          <h2>Vehicle operations at a glance</h2>
          <p>Browse the fleet, inspect status changes quickly, and keep registration workflows moving.</p>
        </div>
        <div className="hero-metrics">
          <div className="metric-pill">
            <strong>{vehicles.length}</strong>
            <span>Total vehicles</span>
          </div>
          <div className="metric-pill">
            <strong>{activeCount}</strong>
            <span>Active or new</span>
          </div>
          <div className="metric-pill">
            <strong>{typeCount}</strong>
            <span>Vehicle types</span>
          </div>
        </div>
      </div>

      <div className="card elevated-card">
        <div className="table-toolbar">
          <input
            className="toolbar-input"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by plate, make, or model"
          />
          <select className="toolbar-select" value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option value="ALL">All statuses</option>
            <option value="ACTIVE">Active</option>
            <option value="NEW">New</option>
            <option value="PENDING">Pending</option>
            <option value="EXPIRED">Expired</option>
          </select>
        </div>

        {isLoading && <div className="spinner" />}
        {isError && (
          <div className="state-panel state-error">
            <h3>We could not load vehicle records</h3>
            <p>{error?.message || 'Please check the API connection and try again.'}</p>
          </div>
        )}
        {!isLoading && !isError && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Plate</th>
                  <th>Manufacture</th>
                  <th>Model</th>
                  <th>Year</th>
                  <th>Type</th>
                  <th>Status</th>
                  {isAuthenticated && <th>Actions</th>}
                </tr>
              </thead>
              <tbody>
                {filteredVehicles.length === 0 && (
                  <tr>
                    <td colSpan={isAuthenticated ? 8 : 7}>
                      <div className="state-panel">
                        <h3>No vehicles match this view</h3>
                        <p>Try a different search or filter, or add your first registration record.</p>
                      </div>
                    </td>
                  </tr>
                )}
                {filteredVehicles.map((v, i) => (
                  <tr key={v.id || v._id || i}>
                    <td>{i + 1}</td>
                    <td><strong>{v.plateNumber || v.registration?.plateNumber || '-'}</strong></td>
                    <td>{v.manufacture}</td>
                    <td>{v.model}</td>
                    <td>{v.year}</td>
                    <td>{v.vehicleType}</td>
                    <td><StatusBadge value={v.status} /></td>
                    {isAuthenticated && (
                      <td>
                        <button
                          className="btn btn-outline"
                          style={{ padding: '0.3rem 0.75rem', fontSize: '0.8rem' }}
                          onClick={() => navigate(`/vehicle/${v.id || v._id}`)}
                        >
                          View
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  )
}

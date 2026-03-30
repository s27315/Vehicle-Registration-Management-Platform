import { useMemo, useState } from 'react'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vehicleApi, useApiMode } from '../services/api'
import StatusBadge from '../components/StatusBadge'
import ConfirmModal from '../components/ConfirmModal'

export default function Dashboard() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [deleteTarget, setDeleteTarget] = useState(null)
  const apiMode = useApiMode()
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('ALL')

  const { data, isLoading } = useQuery({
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

  const deleteMutation = useMutation({
    mutationFn: (id) => vehicleApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] })
      toast.success('Vehicle deleted successfully')
      setDeleteTarget(null)
    },
    onError: (err) => {
      toast.error(err?.response?.data?.message || 'Failed to delete vehicle')
      setDeleteTarget(null)
    },
  })

  const stats = {
    total: vehicles.length,
    active: vehicles.filter(v => v.status === 'NEW' || v.registrationStatus === 'ACTIVE' || v.status === 'ACTIVE').length,
    types: [...new Set(vehicles.map(v => v.vehicleType).filter(Boolean))].length,
  }

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Admin Workspace</span>
          <h1>Dashboard</h1>
          <p className="page-subtitle">Manage records, review statuses, and keep the fleet current.</p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/vehicle/new')}>
          Register Vehicle
        </button>
      </div>

      {apiMode === 'demo' && (
        <div className="status-banner">
          <strong>Working in demo mode.</strong> Create, edit, and delete actions are being saved locally until a live API is available.
        </div>
      )}

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-val">{stats.total}</div>
          <div className="stat-label">Total Vehicles</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{stats.active}</div>
          <div className="stat-label">Active / New</div>
        </div>
        <div className="stat-card">
          <div className="stat-val">{stats.types}</div>
          <div className="stat-label">Vehicle Types</div>
        </div>
      </div>

      <div className="card elevated-card">
        <h2 className="section-title">All Vehicles</h2>
        <div className="table-toolbar">
          <input
            className="toolbar-input"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search vehicle records"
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
        {!isLoading && (
          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Plate</th>
                  <th>Manufacture / Model</th>
                  <th>Year</th>
                  <th>Type</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredVehicles.length === 0 && (
                  <tr>
                    <td colSpan={7}>
                      <div className="state-panel">
                        <h3>No matching vehicles found</h3>
                        <p>Adjust your search or filter, or register a new vehicle.</p>
                      </div>
                    </td>
                  </tr>
                )}
                {filteredVehicles.map((v, i) => {
                  const id = v.id || v._id
                  return (
                    <tr key={id || i}>
                      <td>{i + 1}</td>
                      <td><strong>{v.plateNumber || v.registration?.plateNumber || '-'}</strong></td>
                      <td>{v.manufacture} {v.model}</td>
                      <td>{v.year}</td>
                      <td>{v.vehicleType}</td>
                      <td><StatusBadge value={v.status} /></td>
                      <td className="action-row">
                        <button
                          className="btn btn-outline"
                          style={{ padding: '0.3rem 0.65rem', fontSize: '0.78rem' }}
                          onClick={() => navigate(`/vehicle/${id}`)}
                        >
                          View
                        </button>
                        <button
                          className="btn btn-ghost"
                          style={{ padding: '0.3rem 0.65rem', fontSize: '0.78rem' }}
                          onClick={() => navigate(`/vehicle/${id}/edit`)}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger"
                          style={{ padding: '0.3rem 0.65rem', fontSize: '0.78rem' }}
                          onClick={() => setDeleteTarget(v)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {deleteTarget && (
        <ConfirmModal
          message={`Are you sure you want to delete ${deleteTarget.manufacture} ${deleteTarget.model} (${deleteTarget.plateNumber || deleteTarget.registration?.plateNumber || 'N/A'})?`}
          onConfirm={() => deleteMutation.mutate(deleteTarget.id || deleteTarget._id)}
          onCancel={() => setDeleteTarget(null)}
          loading={deleteMutation.isPending}
        />
      )}
    </div>
  )
}

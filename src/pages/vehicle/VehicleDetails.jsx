import { useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import toast from 'react-hot-toast'
import { vehicleApi } from '../../services/api'
import StatusBadge from '../../components/StatusBadge'
import ConfirmModal from '../../components/ConfirmModal'

const TABS = ['Info', 'Owner', 'Registration', 'Insurance']

function InfoGrid({ items }) {
  return (
    <div className="info-grid">
      {items.map(([label, value]) => (
        <div className="info-item" key={label}>
          <div className="info-label">{label}</div>
          <div className="info-val">{value ?? '-'}</div>
        </div>
      ))}
    </div>
  )
}

function TabInfo({ id }) {
  const { data, isLoading } = useQuery({
    queryKey: ['vehicle-info', id],
    queryFn: () => vehicleApi.getInfo(id),
  })

  if (isLoading) return <div className="spinner" />
  const v = data?.data ?? data

  return (
    <InfoGrid items={[
      ['Manufacturer', v?.manufacture],
      ['Model', v?.model],
      ['Year', v?.year],
      ['Vehicle Type', v?.vehicleType],
      ['Fuel Type', v?.fuelType],
      ['Body Type', v?.bodyType],
      ['Color', v?.color],
      ['Engine Capacity', v?.engineCapacity ? `${v.engineCapacity} cc` : null],
      ['Seating Capacity', v?.seatingCapacity],
      ['Odometer', v?.odometerReading ? `${v.odometerReading} km` : null],
      ['Purpose', v?.purpose],
      ['Status', v?.status],
    ]} />
  )
}

function TabOwner({ id }) {
  const { data, isLoading } = useQuery({
    queryKey: ['vehicle-owner', id],
    queryFn: () => vehicleApi.getOwner(id),
  })

  if (isLoading) return <div className="spinner" />
  const o = data?.data ?? data

  return (
    <InfoGrid items={[
      ['Owner Name', o?.ownerName],
      ['Owner Type', o?.ownerType],
      ['National ID', o?.nationalId],
      ['Mobile', o?.mobileNumber],
      ['Email', o?.email],
      ['Address', o?.address],
      ['Company Reg. No.', o?.companyRegNumber],
      ['Passport', o?.passportNumber],
    ]} />
  )
}

function TabRegistration({ id }) {
  const { data, isLoading } = useQuery({
    queryKey: ['vehicle-registration', id],
    queryFn: () => vehicleApi.getRegistration(id),
  })

  if (isLoading) return <div className="spinner" />
  const r = data?.data ?? data
  const fmt = d => (d ? new Date(d).toLocaleDateString() : '-')

  return (
    <InfoGrid items={[
      ['Plate Number', r?.plateNumber],
      ['Plate Type', r?.plateType],
      ['Registration Date', fmt(r?.registrationDate)],
      ['Expiry Date', fmt(r?.expiryDate)],
      ['Status', r?.registrationStatus],
      ['Roadworthy Cert.', r?.roadworthyCert],
      ['Customs Ref.', r?.customsRef],
      ['Proof of Ownership', r?.proofOfOwnership],
    ]} />
  )
}

function TabInsurance({ id }) {
  const { data, isLoading } = useQuery({
    queryKey: ['vehicle-insurance', id],
    queryFn: () => vehicleApi.getInsurance(id),
  })

  if (isLoading) return <div className="spinner" />
  const ins = data?.data ?? data
  const fmt = d => (d ? new Date(d).toLocaleDateString() : '-')

  return (
    <InfoGrid items={[
      ['Policy Number', ins?.policyNumber],
      ['Company', ins?.companyName],
      ['Insurance Type', ins?.insuranceType],
      ['Expiry Date', fmt(ins?.insuranceExpiryDate)],
      ['Status', ins?.insuranceStatus],
      ['State', ins?.state],
    ]} />
  )
}

export default function VehicleDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const [activeTab, setActiveTab] = useState(0)
  const [showDelete, setShowDelete] = useState(false)

  const { data, isLoading } = useQuery({
    queryKey: ['vehicle', id],
    queryFn: () => vehicleApi.getById(id),
  })

  const vehicle = data?.data ?? data

  const deleteMutation = useMutation({
    mutationFn: () => vehicleApi.remove(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] })
      toast.success('Vehicle deleted')
      navigate('/dashboard')
    },
    onError: (err) => toast.error(err?.response?.data?.message || 'Delete failed'),
  })

  if (isLoading) return <div className="spinner" />

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <h1>{vehicle?.manufacture} {vehicle?.model}</h1>
          <div style={{ color: 'var(--muted)', fontSize: '0.88rem', marginTop: '0.25rem' }}>
            {vehicle?.plateNumber || vehicle?.registration?.plateNumber || 'No plate'} {' · '}
            <StatusBadge value={vehicle?.status} />
          </div>
        </div>
        <div className="action-row">
          <button className="btn btn-outline" onClick={() => navigate(`/vehicle/${id}/edit`)}>Edit</button>
          <button className="btn btn-danger" onClick={() => setShowDelete(true)}>Delete</button>
        </div>
      </div>

      <div className="detail-summary-grid">
        <div className="detail-summary-card">
          <span>Plate</span>
          <strong>{vehicle?.plateNumber || vehicle?.registration?.plateNumber || 'Unassigned'}</strong>
        </div>
        <div className="detail-summary-card">
          <span>Owner</span>
          <strong>{vehicle?.owner?.ownerName || 'Not captured'}</strong>
        </div>
        <div className="detail-summary-card">
          <span>Insurance</span>
          <strong>{vehicle?.insurance?.insuranceStatus || 'Unknown'}</strong>
        </div>
      </div>

      <div className="card elevated-card">
        <div className="tabs">
          {TABS.map((tab, i) => (
            <button key={tab} className={`tab-btn ${activeTab === i ? 'active' : ''}`} onClick={() => setActiveTab(i)}>
              {tab}
            </button>
          ))}
        </div>
        {activeTab === 0 && <TabInfo id={id} />}
        {activeTab === 1 && <TabOwner id={id} />}
        {activeTab === 2 && <TabRegistration id={id} />}
        {activeTab === 3 && <TabInsurance id={id} />}
      </div>

      {showDelete && (
        <ConfirmModal
          message={`Delete ${vehicle?.manufacture} ${vehicle?.model}? This action cannot be undone.`}
          onConfirm={() => deleteMutation.mutate()}
          onCancel={() => setShowDelete(false)}
          loading={deleteMutation.isPending}
        />
      )}
    </div>
  )
}

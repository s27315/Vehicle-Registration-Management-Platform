import axios from 'axios'
import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'vrm_demo_vehicles'
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').trim()

const seedVehicles = [
  {
    id: 'demo-1',
    manufacture: 'Toyota',
    model: 'Corolla Quest',
    year: 2022,
    vehicleType: 'Sedan',
    fuelType: 'Petrol',
    bodyType: 'Saloon',
    color: 'Pearl White',
    engineCapacity: 1798,
    seatingCapacity: 5,
    odometerReading: 24800,
    purpose: 'Private',
    status: 'ACTIVE',
    owner: {
      ownerName: 'Ayanda Mokoena',
      ownerType: 'Individual',
      nationalId: '9001015800081',
      mobileNumber: '+27 82 555 0147',
      email: 'ayanda@example.com',
      address: '14 Riverview Drive, Johannesburg',
      companyRegNumber: '',
      passportNumber: '',
    },
    registration: {
      plateNumber: 'VRM 204 GP',
      plateType: 'Standard',
      registrationDate: '2025-02-14',
      expiryDate: '2026-02-14',
      registrationStatus: 'ACTIVE',
      roadworthyCert: 'RW-22194',
      customsRef: 'CUS-99021',
      proofOfOwnership: 'Invoice',
    },
    insurance: {
      policyNumber: 'POL-884201',
      companyName: 'Momentum Insure',
      insuranceType: 'Comprehensive',
      insuranceExpiryDate: '2026-02-14',
      insuranceStatus: 'ACTIVE',
      state: 'Valid',
    },
  },
  {
    id: 'demo-2',
    manufacture: 'Ford',
    model: 'Ranger XLT',
    year: 2021,
    vehicleType: 'Pickup',
    fuelType: 'Diesel',
    bodyType: 'Double Cab',
    color: 'Magnetic Grey',
    engineCapacity: 1996,
    seatingCapacity: 5,
    odometerReading: 61120,
    purpose: 'Commercial',
    status: 'PENDING',
    owner: {
      ownerName: 'Blue Ridge Logistics',
      ownerType: 'Company',
      nationalId: '',
      mobileNumber: '+27 11 702 4400',
      email: 'fleet@blueridge.co.za',
      address: '88 Kyalami Park, Midrand',
      companyRegNumber: '2019/441207/07',
      passportNumber: '',
    },
    registration: {
      plateNumber: 'TRK 882 GP',
      plateType: 'Commercial',
      registrationDate: '2025-09-05',
      expiryDate: '2026-09-05',
      registrationStatus: 'PENDING',
      roadworthyCert: 'RW-31802',
      customsRef: 'CUS-44111',
      proofOfOwnership: 'Finance settlement',
    },
    insurance: {
      policyNumber: 'POL-762100',
      companyName: 'Santam',
      insuranceType: 'Fleet',
      insuranceExpiryDate: '2026-09-05',
      insuranceStatus: 'ACTIVE',
      state: 'Review',
    },
  },
  {
    id: 'demo-3',
    manufacture: 'Volkswagen',
    model: 'Polo Vivo',
    year: 2020,
    vehicleType: 'Hatchback',
    fuelType: 'Petrol',
    bodyType: 'Hatch',
    color: 'Deep Black',
    engineCapacity: 1598,
    seatingCapacity: 5,
    odometerReading: 83455,
    purpose: 'Private',
    status: 'EXPIRED',
    owner: {
      ownerName: 'Naledi Dlamini',
      ownerType: 'Individual',
      nationalId: '9302240123088',
      mobileNumber: '+27 71 900 2211',
      email: 'naledi@example.com',
      address: '51 Silver Oak Estate, Pretoria',
      companyRegNumber: '',
      passportNumber: '',
    },
    registration: {
      plateNumber: 'NAL 771 GP',
      plateType: 'Standard',
      registrationDate: '2024-01-10',
      expiryDate: '2025-01-10',
      registrationStatus: 'EXPIRED',
      roadworthyCert: 'RW-10220',
      customsRef: '',
      proofOfOwnership: 'Title deed',
    },
    insurance: {
      policyNumber: 'POL-221984',
      companyName: 'OUTsurance',
      insuranceType: 'Third Party',
      insuranceExpiryDate: '2025-01-10',
      insuranceStatus: 'EXPIRED',
      state: 'Expired',
    },
  },
]

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

let apiMode = 'live'
const listeners = new Set()

function emitMode(nextMode) {
  if (apiMode === nextMode) return
  apiMode = nextMode
  listeners.forEach(listener => listener())
}

export function useApiMode() {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    () => apiMode,
    () => apiMode,
  )
}

function clone(value) {
  return JSON.parse(JSON.stringify(value))
}

function getStoredVehicles() {
  const raw = localStorage.getItem(STORAGE_KEY)

  if (!raw) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seedVehicles))
    return clone(seedVehicles)
  }

  try {
    const parsed = JSON.parse(raw)
    if (Array.isArray(parsed) && parsed.length > 0) return parsed
  } catch {
    // Ignore malformed local data and fall back to seeds.
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(seedVehicles))
  return clone(seedVehicles)
}

function setStoredVehicles(vehicles) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(vehicles))
}

function toNumber(value) {
  if (value === '' || value === null || value === undefined) return ''
  const numeric = Number(value)
  return Number.isNaN(numeric) ? value : numeric
}

function normalizeVehiclePayload(data, existingId) {
  const owner = {
    ownerName: data.ownerName || '',
    ownerType: data.ownerType || '',
    nationalId: data.nationalId || '',
    mobileNumber: data.mobileNumber || '',
    email: data.email || '',
    address: data.address || '',
    companyRegNumber: data.companyRegNumber || '',
    passportNumber: data.passportNumber || '',
  }

  const registration = {
    plateNumber: data.plateNumber || '',
    plateType: data.plateType || '',
    registrationDate: data.registrationDate || '',
    expiryDate: data.expiryDate || '',
    registrationStatus: data.registrationStatus || data.status || '',
    roadworthyCert: data.roadworthyCert || '',
    customsRef: data.customsRef || '',
    proofOfOwnership: data.proofOfOwnership || '',
  }

  const insurance = {
    policyNumber: data.policyNumber || '',
    companyName: data.companyName || '',
    insuranceType: data.insuranceType || '',
    insuranceExpiryDate: data.insuranceExpiryDate || '',
    insuranceStatus: data.insuranceStatus || '',
    state: data.state || '',
  }

  return {
    id: existingId || `demo-${Date.now()}`,
    manufacture: data.manufacture || '',
    model: data.model || '',
    year: toNumber(data.year),
    vehicleType: data.vehicleType || '',
    fuelType: data.fuelType || '',
    bodyType: data.bodyType || '',
    color: data.color || '',
    engineCapacity: toNumber(data.engineCapacity),
    seatingCapacity: toNumber(data.seatingCapacity),
    odometerReading: toNumber(data.odometerReading),
    purpose: data.purpose || '',
    status: data.status || registration.registrationStatus || 'NEW',
    plateNumber: registration.plateNumber,
    registrationStatus: registration.registrationStatus,
    policyNumber: insurance.policyNumber,
    insuranceStatus: insurance.insuranceStatus,
    owner,
    registration,
    insurance,
  }
}

function getVehicleOrThrow(id) {
  const vehicle = getStoredVehicles().find(item => String(item.id) === String(id))
  if (!vehicle) {
    const error = new Error('Vehicle not found')
    error.response = { data: { message: 'Vehicle not found' }, status: 404 }
    throw error
  }
  return clone(vehicle)
}

function shouldFallback(error) {
  const status = error?.response?.status
  return !status || status === 404 || error?.code === 'ERR_NETWORK' || error?.code === 'ECONNABORTED'
}

async function withFallback(remoteCall, localCall) {
  try {
    const result = await remoteCall()
    emitMode('live')
    return result
  } catch (error) {
    if (!shouldFallback(error)) throw error
    emitMode('demo')
    return localCall()
  }
}

export const vehicleApi = {
  getAll: () => withFallback(
    () => api.get('/vehicle').then(r => r.data),
    () => clone(getStoredVehicles()),
  ),
  getById: (id) => withFallback(
    () => api.get(`/vehicle/${id}`).then(r => r.data),
    () => getVehicleOrThrow(id),
  ),
  getInfo: (id) => withFallback(
    () => api.get(`/vehicle/${id}/info`).then(r => r.data),
    () => getVehicleOrThrow(id),
  ),
  getOwner: (id) => withFallback(
    () => api.get(`/vehicle/${id}/owner`).then(r => r.data),
    () => getVehicleOrThrow(id).owner,
  ),
  getRegistration: (id) => withFallback(
    () => api.get(`/vehicle/${id}/registration`).then(r => r.data),
    () => getVehicleOrThrow(id).registration,
  ),
  getInsurance: (id) => withFallback(
    () => api.get(`/vehicle/${id}/insurance`).then(r => r.data),
    () => getVehicleOrThrow(id).insurance,
  ),
  create: (data) => withFallback(
    () => api.post('/vehicle', data).then(r => r.data),
    () => {
      const vehicles = getStoredVehicles()
      const created = normalizeVehiclePayload(data)
      vehicles.unshift(created)
      setStoredVehicles(vehicles)
      return clone(created)
    },
  ),
  update: (id, data) => withFallback(
    () => api.put(`/vehicle/${id}`, data).then(r => r.data),
    () => {
      const vehicles = getStoredVehicles()
      const index = vehicles.findIndex(item => String(item.id) === String(id))
      if (index < 0) return getVehicleOrThrow(id)
      const updated = normalizeVehiclePayload(data, id)
      vehicles[index] = updated
      setStoredVehicles(vehicles)
      return clone(updated)
    },
  ),
  remove: (id) => withFallback(
    () => api.delete(`/vehicle/${id}`).then(r => r.data),
    () => {
      const vehicles = getStoredVehicles().filter(item => String(item.id) !== String(id))
      setStoredVehicles(vehicles)
      return { success: true }
    },
  ),
}

export default api

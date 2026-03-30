import { useState, useEffect } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate, useParams } from 'react-router-dom'
import toast from 'react-hot-toast'
import { vehicleApi } from '../../services/api'
import { vehicleInfoSchema, ownerSchema, registrationInsuranceSchema } from '../../schemas/vehicleSchema'
import StepVehicleInfo from './StepVehicleInfo'
import StepOwnerInfo from './StepOwnerInfo'
import StepRegistrationInsurance from './StepRegistrationInsurance'

const STEPS = ['Vehicle Info', 'Owner Info', 'Registration & Insurance']
const stepSchemas = [vehicleInfoSchema, ownerSchema, registrationInsuranceSchema]

function Stepper({ current }) {
  return (
    <div className="stepper">
      {STEPS.map((label, i) => (
        <div key={i} style={{ display: 'flex', alignItems: 'center', flex: i < STEPS.length - 1 ? 1 : 'none' }}>
          <div className={`step ${i === current ? 'active' : i < current ? 'done' : ''}`}>
            <div className="step-num">{i < current ? 'OK' : i + 1}</div>
            <div className="step-label">{label}</div>
          </div>
          {i < STEPS.length - 1 && <div className="step-line" />}
        </div>
      ))}
    </div>
  )
}

function fmt(dateStr) {
  if (!dateStr) return ''
  try {
    return new Date(dateStr).toISOString().slice(0, 16)
  } catch {
    return ''
  }
}

export default function VehicleEdit() {
  const { id } = useParams()
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery({
    queryKey: ['vehicle', id],
    queryFn: () => vehicleApi.getById(id),
  })

  const vehicle = data?.data ?? data

  const methods = useForm({
    resolver: zodResolver(stepSchemas[step]),
    mode: 'onChange',
  })

  useEffect(() => {
    if (!vehicle) return
    const reg = vehicle.registration || {}
    const ins = vehicle.insurance || {}
    const owner = vehicle.owner || {}

    methods.reset({
      manufacture: vehicle.manufacture || '',
      model: vehicle.model || '',
      year: vehicle.year || '',
      vehicleType: vehicle.vehicleType || '',
      fuelType: vehicle.fuelType || '',
      bodyType: vehicle.bodyType || '',
      color: vehicle.color || '',
      engineCapacity: vehicle.engineCapacity || '',
      seatingCapacity: vehicle.seatingCapacity || '',
      odometerReading: vehicle.odometerReading || '',
      purpose: vehicle.purpose || '',
      status: vehicle.status || '',
      ownerName: owner.ownerName || vehicle.ownerName || '',
      ownerType: owner.ownerType || vehicle.ownerType || '',
      nationalId: owner.nationalId || vehicle.nationalId || '',
      mobileNumber: owner.mobileNumber || vehicle.mobileNumber || '',
      email: owner.email || vehicle.email || '',
      address: owner.address || vehicle.address || '',
      companyRegNumber: owner.companyRegNumber || vehicle.companyRegNumber || '',
      passportNumber: owner.passportNumber || vehicle.passportNumber || '',
      plateNumber: reg.plateNumber || vehicle.plateNumber || '',
      plateType: reg.plateType || vehicle.plateType || '',
      registrationDate: fmt(reg.registrationDate || vehicle.registrationDate),
      expiryDate: fmt(reg.expiryDate || vehicle.expiryDate),
      registrationStatus: reg.registrationStatus || vehicle.registrationStatus || '',
      roadworthyCert: reg.roadworthyCert || vehicle.roadworthyCert || '',
      customsRef: reg.customsRef || vehicle.customsRef || '',
      proofOfOwnership: reg.proofOfOwnership || vehicle.proofOfOwnership || '',
      policyNumber: ins.policyNumber || vehicle.policyNumber || '',
      companyName: ins.companyName || vehicle.companyName || '',
      insuranceType: ins.insuranceType || vehicle.insuranceType || '',
      insuranceExpiryDate: fmt(ins.insuranceExpiryDate || vehicle.insuranceExpiryDate),
      insuranceStatus: ins.insuranceStatus || vehicle.insuranceStatus || '',
      state: ins.state || vehicle.state || '',
    })
  }, [vehicle, methods])

  const mutation = useMutation({
    mutationFn: (formData) => vehicleApi.update(id, formData),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] })
      queryClient.invalidateQueries({ queryKey: ['vehicle', id] })
      toast.success('Vehicle updated successfully!')
      navigate(`/vehicle/${id}`)
    },
    onError: (err) => {
      const errors = err?.response?.data?.errors
      if (Array.isArray(errors)) {
        errors.forEach(e => toast.error(e.message || e))
      } else {
        toast.error(err?.response?.data?.message || 'Update failed')
      }
    },
  })

  async function handleNext() {
    const valid = await methods.trigger()
    if (valid) setStep(s => s + 1)
  }

  if (isLoading) return <div className="spinner" />

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Update Record</span>
          <h1>Edit Vehicle</h1>
          <p className="page-subtitle">Review and update the registration record without leaving the workflow.</p>
        </div>
      </div>
      <div className="card elevated-card">
        <Stepper current={step} />
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(formData => mutation.mutate(formData))}>
            {step === 0 && <StepVehicleInfo />}
            {step === 1 && <StepOwnerInfo />}
            {step === 2 && <StepRegistrationInsurance />}
            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
              <button type="button" className="btn btn-ghost" onClick={() => setStep(s => s - 1)} disabled={step === 0}>
                Back
              </button>
              {step < STEPS.length - 1 ? (
                <button type="button" className="btn btn-primary" onClick={handleNext}>
                  Next
                </button>
              ) : (
                <button type="submit" className="btn btn-primary" disabled={mutation.isPending}>
                  {mutation.isPending ? 'Saving...' : 'Save Changes'}
                </button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  )
}

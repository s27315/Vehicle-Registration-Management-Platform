import { useState } from 'react'
import { useForm, FormProvider } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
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

export default function VehicleNew() {
  const [step, setStep] = useState(0)
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  const methods = useForm({
    resolver: zodResolver(stepSchemas[step]),
    mode: 'onChange',
    defaultValues: {
      manufacture: '', model: '', year: '', vehicleType: '', fuelType: '',
      bodyType: '', color: '', engineCapacity: '', seatingCapacity: '',
      odometerReading: '', purpose: '', status: '',
      ownerName: '', ownerType: '', nationalId: '', mobileNumber: '',
      email: '', address: '', companyRegNumber: '', passportNumber: '',
      plateNumber: '', plateType: '', registrationDate: '', expiryDate: '',
      registrationStatus: '', roadworthyCert: '', customsRef: '',
      proofOfOwnership: '', policyNumber: '', companyName: '',
      insuranceType: '', insuranceExpiryDate: '', insuranceStatus: '', state: '',
    },
  })

  const mutation = useMutation({
    mutationFn: vehicleApi.create,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['vehicles'] })
      toast.success('Vehicle registered successfully!')
      navigate('/dashboard')
    },
    onError: (err) => {
      const errors = err?.response?.data?.errors
      if (Array.isArray(errors)) {
        errors.forEach(e => toast.error(e.message || e))
      } else {
        toast.error(err?.response?.data?.message || 'Registration failed')
      }
    },
  })

  async function handleNext() {
    const valid = await methods.trigger()
    if (valid) setStep(s => s + 1)
  }

  function handleBack() {
    setStep(s => s - 1)
  }

  function handleSubmit(data) {
    mutation.mutate(data)
  }

  return (
    <div className="page-stack">
      <div className="page-header">
        <div>
          <span className="eyebrow">Registration Wizard</span>
          <h1>Register New Vehicle</h1>
          <p className="page-subtitle">Capture the vehicle, owner, registration, and insurance details step by step.</p>
        </div>
      </div>
      <div className="card elevated-card">
        <Stepper current={step} />
        <FormProvider {...methods}>
          <form onSubmit={methods.handleSubmit(handleSubmit)}>
            {step === 0 && <StepVehicleInfo />}
            {step === 1 && <StepOwnerInfo />}
            {step === 2 && <StepRegistrationInsurance />}

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)' }}>
              <button type="button" className="btn btn-ghost" onClick={handleBack} disabled={step === 0}>
                Back
              </button>
              {step < STEPS.length - 1 ? (
                <button type="button" className="btn btn-primary" onClick={handleNext}>
                  Next
                </button>
              ) : (
                <button type="submit" className="btn btn-primary" disabled={mutation.isPending}>
                  {mutation.isPending ? 'Submitting...' : 'Register Vehicle'}
                </button>
              )}
            </div>
          </form>
        </FormProvider>
      </div>
    </div>
  )
}

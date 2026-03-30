import { useFormContext } from 'react-hook-form'
import FormField from '../../components/FormField'

const PLATE_TYPES = ['PRIVATE', 'COMMERCIAL', 'GOVERNMENT', 'DIPLOMATIC', 'PERSONALIZED']
const REG_STATUSES = ['ACTIVE', 'SUSPENDED', 'EXPIRED', 'PENDING']
const INS_STATUSES = ['ACTIVE', 'SUSPENDED', 'EXPIRED']

export default function StepRegistrationInsurance() {
  const { register, formState: { errors } } = useFormContext()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h3 style={{ marginBottom: '0.25rem' }}>Registration Details</h3>
      <div className="grid-2">
        <FormField label="Plate Number" error={errors.plateNumber?.message} required hint="Official registration plate">
          <input {...register('plateNumber')} className={errors.plateNumber ? 'error' : ''} placeholder="e.g. RAB 123 A" />
        </FormField>
        <FormField label="Plate Type" error={errors.plateType?.message} required>
          <select {...register('plateType')} className={errors.plateType ? 'error' : ''}>
            <option value="">Select plate type</option>
            {PLATE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </FormField>
      </div>
      <div className="grid-3">
        <FormField label="Registration Date" error={errors.registrationDate?.message} required>
          <input type="datetime-local" {...register('registrationDate')} className={errors.registrationDate ? 'error' : ''} />
        </FormField>
        <FormField label="Expiry Date" error={errors.expiryDate?.message} required>
          <input type="datetime-local" {...register('expiryDate')} className={errors.expiryDate ? 'error' : ''} />
        </FormField>
        <FormField label="Registration Status" error={errors.registrationStatus?.message} required>
          <select {...register('registrationStatus')} className={errors.registrationStatus ? 'error' : ''}>
            <option value="">Select status</option>
            {REG_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </FormField>
      </div>
      <div className="grid-3">
        <FormField label="Roadworthy Certificate" error={errors.roadworthyCert?.message} required hint="Inspection reference">
          <input {...register('roadworthyCert')} className={errors.roadworthyCert ? 'error' : ''} placeholder="Certificate number" />
        </FormField>
        <FormField label="Customs Reference" error={errors.customsRef?.message} required>
          <input {...register('customsRef')} className={errors.customsRef ? 'error' : ''} placeholder="Customs ref." />
        </FormField>
        <FormField label="Proof of Ownership" error={errors.proofOfOwnership?.message} required>
          <input {...register('proofOfOwnership')} className={errors.proofOfOwnership ? 'error' : ''} placeholder="Document ref." />
        </FormField>
      </div>

      <h3 style={{ marginTop: '0.5rem', marginBottom: '0.25rem' }}>Insurance Details</h3>
      <div className="grid-2">
        <FormField label="Policy Number" error={errors.policyNumber?.message} required hint="Insurance reference">
          <input {...register('policyNumber')} className={errors.policyNumber ? 'error' : ''} placeholder="Policy number" />
        </FormField>
        <FormField label="Insurance Company" error={errors.companyName?.message} required>
          <input {...register('companyName')} className={errors.companyName ? 'error' : ''} placeholder="Company name" />
        </FormField>
      </div>
      <div className="grid-3">
        <FormField label="Insurance Type" error={errors.insuranceType?.message} required>
          <input {...register('insuranceType')} className={errors.insuranceType ? 'error' : ''} placeholder="e.g. Comprehensive" />
        </FormField>
        <FormField label="Insurance Expiry Date" error={errors.insuranceExpiryDate?.message} required>
          <input type="datetime-local" {...register('insuranceExpiryDate')} className={errors.insuranceExpiryDate ? 'error' : ''} />
        </FormField>
        <FormField label="Insurance Status" error={errors.insuranceStatus?.message} required>
          <select {...register('insuranceStatus')} className={errors.insuranceStatus ? 'error' : ''}>
            <option value="">Select status</option>
            {INS_STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </FormField>
      </div>
      <FormField label="State" error={errors.state?.message} required>
        <input {...register('state')} className={errors.state ? 'error' : ''} placeholder="e.g. Kigali" />
      </FormField>
    </div>
  )
}

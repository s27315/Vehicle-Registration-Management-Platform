import { useFormContext, useWatch } from 'react-hook-form'
import FormField from '../../components/FormField'

const OWNER_TYPES = ['INDIVIDUAL', 'COMPANY', 'NGO', 'GOVERNMENT']

export default function StepOwnerInfo() {
  const { register, formState: { errors }, control } = useFormContext()
  const ownerType = useWatch({ control, name: 'ownerType' })

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h3 style={{ marginBottom: '0.5rem' }}>Owner Information</h3>
      <div className="grid-2">
        <FormField label="Owner Name" error={errors.ownerName?.message} required hint="Primary registered owner">
          <input {...register('ownerName')} className={errors.ownerName ? 'error' : ''} placeholder="Full name" />
        </FormField>
        <FormField label="Owner Type" error={errors.ownerType?.message} required>
          <select {...register('ownerType')} className={errors.ownerType ? 'error' : ''}>
            <option value="">Select owner type</option>
            {OWNER_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </FormField>
      </div>
      <div className="grid-2">
        <FormField label="National ID (16 digits)" error={errors.nationalId?.message} required hint="Mandatory for individuals">
          <input {...register('nationalId')} className={errors.nationalId ? 'error' : ''} placeholder="1234567890123456" maxLength={16} />
        </FormField>
        <FormField label="Mobile Number (10 digits)" error={errors.mobileNumber?.message} required>
          <input {...register('mobileNumber')} className={errors.mobileNumber ? 'error' : ''} placeholder="0781234567" maxLength={10} />
        </FormField>
      </div>
      <div className="grid-2">
        <FormField label="Email" error={errors.email?.message} required>
          <input type="email" {...register('email')} className={errors.email ? 'error' : ''} placeholder="owner@example.com" />
        </FormField>
        <FormField label="Address" error={errors.address?.message} required>
          <input {...register('address')} className={errors.address ? 'error' : ''} placeholder="Street, City" />
        </FormField>
      </div>
      {ownerType === 'COMPANY' && (
        <FormField label="Company Registration Number" error={errors.companyRegNumber?.message} required>
          <input {...register('companyRegNumber')} className={errors.companyRegNumber ? 'error' : ''} placeholder="Company reg. number" />
        </FormField>
      )}
      <FormField label="Passport Number (optional)" error={errors.passportNumber?.message}>
        <input {...register('passportNumber')} className={errors.passportNumber ? 'error' : ''} placeholder="Optional" />
      </FormField>
    </div>
  )
}

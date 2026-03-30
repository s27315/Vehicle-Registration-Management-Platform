import { useFormContext } from 'react-hook-form'
import FormField from '../../components/FormField'

const VEHICLE_TYPES = ['ELECTRIC', 'SUV', 'TRUCK', 'MOTORCYCLE', 'BUS', 'VAN', 'PICKUP', 'OTHER']
const FUEL_TYPES = ['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID', 'GAS', 'OTHER']
const PURPOSES = ['PERSONAL', 'COMMERCIAL', 'TAXI', 'GOVERNMENT']
const STATUSES = ['NEW', 'USED', 'REBUILT']

export default function StepVehicleInfo() {
  const { register, formState: { errors } } = useFormContext()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <h3 style={{ marginBottom: '0.5rem' }}>Vehicle Information</h3>
      <div className="grid-2">
        <FormField label="Manufacturer" error={errors.manufacture?.message} required hint="Brand or OEM">
          <input {...register('manufacture')} className={errors.manufacture ? 'error' : ''} placeholder="e.g. Toyota" />
        </FormField>
        <FormField label="Model" error={errors.model?.message} required>
          <input {...register('model')} className={errors.model ? 'error' : ''} placeholder="e.g. Corolla" />
        </FormField>
      </div>
      <div className="grid-3">
        <FormField label="Year" error={errors.year?.message} required hint="Manufacture year">
          <input type="number" {...register('year')} className={errors.year ? 'error' : ''} placeholder="e.g. 2020" />
        </FormField>
        <FormField label="Vehicle Type" error={errors.vehicleType?.message} required>
          <select {...register('vehicleType')} className={errors.vehicleType ? 'error' : ''}>
            <option value="">Select type</option>
            {VEHICLE_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </FormField>
        <FormField label="Fuel Type" error={errors.fuelType?.message} required>
          <select {...register('fuelType')} className={errors.fuelType ? 'error' : ''}>
            <option value="">Select fuel</option>
            {FUEL_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
          </select>
        </FormField>
      </div>
      <div className="grid-2">
        <FormField label="Body Type" error={errors.bodyType?.message} required>
          <input {...register('bodyType')} className={errors.bodyType ? 'error' : ''} placeholder="e.g. Sedan" />
        </FormField>
        <FormField label="Color" error={errors.color?.message} required>
          <input {...register('color')} className={errors.color ? 'error' : ''} placeholder="e.g. White" />
        </FormField>
      </div>
      <div className="grid-3">
        <FormField label="Engine Capacity (cc)" error={errors.engineCapacity?.message} required>
          <input type="number" {...register('engineCapacity')} className={errors.engineCapacity ? 'error' : ''} placeholder="e.g. 1800" />
        </FormField>
        <FormField label="Seating Capacity" error={errors.seatingCapacity?.message} required>
          <input type="number" {...register('seatingCapacity')} className={errors.seatingCapacity ? 'error' : ''} placeholder="e.g. 5" />
        </FormField>
        <FormField label="Odometer Reading (km)" error={errors.odometerReading?.message} required hint="Current mileage">
          <input type="number" {...register('odometerReading')} className={errors.odometerReading ? 'error' : ''} placeholder="e.g. 0" />
        </FormField>
      </div>
      <div className="grid-2">
        <FormField label="Purpose" error={errors.purpose?.message} required>
          <select {...register('purpose')} className={errors.purpose ? 'error' : ''}>
            <option value="">Select purpose</option>
            {PURPOSES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </FormField>
        <FormField label="Vehicle Status" error={errors.status?.message} required>
          <select {...register('status')} className={errors.status ? 'error' : ''}>
            <option value="">Select status</option>
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </FormField>
      </div>
    </div>
  )
}

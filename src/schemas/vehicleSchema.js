import { z } from 'zod'

const currentYear = new Date().getFullYear()

export const vehicleInfoSchema = z.object({
  manufacture: z.string().min(1, 'Manufacturer is required').trim(),
  model: z.string().min(1, 'Model is required').trim(),
  year: z.coerce
    .number({ invalid_type_error: 'Year must be a number' })
    .int()
    .min(1886, 'Year must be 1886 or later')
    .max(currentYear + 1, `Year cannot exceed ${currentYear + 1}`),
  vehicleType: z.enum(['ELECTRIC', 'SUV', 'TRUCK', 'MOTORCYCLE', 'BUS', 'VAN', 'PICKUP', 'OTHER'], {
    errorMap: () => ({ message: 'Select a valid vehicle type' }),
  }),
  fuelType: z.enum(['PETROL', 'DIESEL', 'ELECTRIC', 'HYBRID', 'GAS', 'OTHER'], {
    errorMap: () => ({ message: 'Select a valid fuel type' }),
  }),
  bodyType: z.string().min(1, 'Body type is required').trim(),
  color: z.string().min(1, 'Color is required').trim(),
  engineCapacity: z.coerce.number().int().positive('Engine capacity must be a positive integer'),
  seatingCapacity: z.coerce.number().int().min(1, 'Seating capacity must be at least 1'),
  odometerReading: z.coerce.number().int().min(0, 'Odometer must be 0 or greater'),
  purpose: z.enum(['PERSONAL', 'COMMERCIAL', 'TAXI', 'GOVERNMENT'], {
    errorMap: () => ({ message: 'Select a valid purpose' }),
  }),
  status: z.enum(['NEW', 'USED', 'REBUILT'], {
    errorMap: () => ({ message: 'Select a valid status' }),
  }),
})

export const ownerSchema = z.object({
  ownerName: z.string().min(1, 'Owner name is required').trim(),
  ownerType: z.enum(['INDIVIDUAL', 'COMPANY', 'NGO', 'GOVERNMENT'], {
    errorMap: () => ({ message: 'Select a valid owner type' }),
  }),
  nationalId: z.string().regex(/^\d{16}$/, 'National ID must be exactly 16 digits'),
  mobileNumber: z.string().regex(/^\d{10}$/, 'Mobile number must be exactly 10 digits'),
  email: z.string().email('Enter a valid email address'),
  address: z.string().min(1, 'Address is required').trim(),
  companyRegNumber: z.string().optional(),
  passportNumber: z.string().optional(),
}).superRefine((data, ctx) => {
  if (data.ownerType === 'COMPANY' && !data.companyRegNumber?.trim()) {
    ctx.addIssue({
      path: ['companyRegNumber'],
      code: z.ZodIssueCode.custom,
      message: 'Company registration number is required for COMPANY owner type',
    })
  }
  if (data.passportNumber !== undefined && data.passportNumber !== '' && !data.passportNumber.trim()) {
    ctx.addIssue({
      path: ['passportNumber'],
      code: z.ZodIssueCode.custom,
      message: 'Passport number cannot be empty spaces',
    })
  }
})

const futureDate = z.string()
  .min(1, 'Date is required')
  .refine(val => !isNaN(Date.parse(val)), 'Must be a valid date')
  .refine(val => new Date(val) > new Date(), 'Date cannot be in the past')

export const registrationInsuranceSchema = z.object({
  plateNumber: z.string().regex(
    /^(R[A-Z]{2}|GR|CD)\s?\d{3}\s?[A-Z]?$/i,
    'Invalid Rwandan plate number (e.g. RAB 123 A)'
  ),
  plateType: z.enum(['PRIVATE', 'COMMERCIAL', 'GOVERNMENT', 'DIPLOMATIC', 'PERSONALIZED'], {
    errorMap: () => ({ message: 'Select a valid plate type' }),
  }),
  registrationDate: z.string().min(1, 'Registration date is required').refine(val => !isNaN(Date.parse(val)), 'Must be a valid date'),
  expiryDate: futureDate,
  registrationStatus: z.enum(['ACTIVE', 'SUSPENDED', 'EXPIRED', 'PENDING'], {
    errorMap: () => ({ message: 'Select a valid registration status' }),
  }),
  roadworthyCert: z.string().min(1, 'Roadworthy certificate is required').trim(),
  customsRef: z.string().min(1, 'Customs reference is required').trim(),
  proofOfOwnership: z.string().min(1, 'Proof of ownership is required').trim(),
  policyNumber: z.string().min(1, 'Policy number is required').trim(),
  companyName: z.string().min(1, 'Insurance company name is required').trim(),
  insuranceType: z.string().min(1, 'Insurance type is required').trim(),
  insuranceExpiryDate: futureDate,
  insuranceStatus: z.enum(['ACTIVE', 'SUSPENDED', 'EXPIRED'], {
    errorMap: () => ({ message: 'Select a valid insurance status' }),
  }),
  state: z.string().min(1, 'State is required').trim(),
})

export const fullVehicleSchema = vehicleInfoSchema.merge(ownerSchema).merge(registrationInsuranceSchema)

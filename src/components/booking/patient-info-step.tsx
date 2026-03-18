"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { cn } from "@/lib/utils"

// Schema for just the patient info fields (subset of bookingSchema)
const patientInfoSchema = z.object({
  firstName: z
    .string()
    .min(1, "First name is required")
    .max(50, "First name is too long"),
  lastName: z
    .string()
    .min(1, "Last name is required")
    .max(50, "Last name is too long"),
  email: z.string().email("Please enter a valid email address"),
  phone: z
    .string()
    .min(10, "Please enter a valid phone number")
    .max(15, "Phone number is too long"),
  dateOfBirth: z.string().min(1, "Date of birth is required"),
  healthCardNumber: z
    .string()
    .optional()
    .refine(
      (val) => !val || /^\d{4}-\d{3}-\d{3}$/.test(val),
      "Health card format: 1234-567-890"
    ),
  reason: z.string().optional(),
  isNewPatient: z.boolean(),
})

type PatientInfoData = z.infer<typeof patientInfoSchema>

interface PatientInfoStepProps {
  defaultValues: PatientInfoData
  onSubmit: (data: PatientInfoData) => void
  formId: string
}

export function PatientInfoStep({
  defaultValues,
  onSubmit,
  formId,
}: PatientInfoStepProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<PatientInfoData>({
    resolver: zodResolver(patientInfoSchema),
    defaultValues,
  })

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-lg font-semibold text-foreground">
          Your Information
        </h2>
        <p className="text-sm text-muted-foreground">
          Please provide your details so we can prepare for your visit.
        </p>
      </div>

      <form
        id={formId}
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
        noValidate
      >
        {/* Name row */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="firstName">
              First Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="firstName"
              placeholder="Jane"
              autoComplete="given-name"
              aria-invalid={!!errors.firstName}
              aria-describedby={errors.firstName ? "firstName-error" : undefined}
              {...register("firstName")}
            />
            {errors.firstName && (
              <p id="firstName-error" className="text-xs text-destructive">
                {errors.firstName.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="lastName">
              Last Name <span className="text-destructive">*</span>
            </Label>
            <Input
              id="lastName"
              placeholder="Smith"
              autoComplete="family-name"
              aria-invalid={!!errors.lastName}
              aria-describedby={errors.lastName ? "lastName-error" : undefined}
              {...register("lastName")}
            />
            {errors.lastName && (
              <p id="lastName-error" className="text-xs text-destructive">
                {errors.lastName.message}
              </p>
            )}
          </div>
        </div>

        {/* Email and Phone */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="email">
              Email <span className="text-destructive">*</span>
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="jane@example.com"
              autoComplete="email"
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
              {...register("email")}
            />
            {errors.email && (
              <p id="email-error" className="text-xs text-destructive">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="phone">
              Phone <span className="text-destructive">*</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="905-555-1234"
              autoComplete="tel"
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              {...register("phone")}
            />
            {errors.phone && (
              <p id="phone-error" className="text-xs text-destructive">
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>

        {/* Date of Birth and Health Card */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="dateOfBirth">
              Date of Birth <span className="text-destructive">*</span>
            </Label>
            <Input
              id="dateOfBirth"
              type="date"
              autoComplete="bday"
              aria-invalid={!!errors.dateOfBirth}
              aria-describedby={
                errors.dateOfBirth ? "dateOfBirth-error" : undefined
              }
              {...register("dateOfBirth")}
            />
            {errors.dateOfBirth && (
              <p id="dateOfBirth-error" className="text-xs text-destructive">
                {errors.dateOfBirth.message}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="healthCardNumber">
              Health Card Number{" "}
              <span className="text-muted-foreground font-normal">
                (optional)
              </span>
            </Label>
            <Input
              id="healthCardNumber"
              placeholder="1234-567-890"
              aria-invalid={!!errors.healthCardNumber}
              aria-describedby="healthCard-hint healthCard-error"
              {...register("healthCardNumber")}
            />
            <p
              id="healthCard-hint"
              className="text-xs text-muted-foreground"
            >
              Format: 1234-567-890
            </p>
            {errors.healthCardNumber && (
              <p id="healthCard-error" className="text-xs text-destructive">
                {errors.healthCardNumber.message}
              </p>
            )}
          </div>
        </div>

        {/* Reason */}
        <div className="space-y-1.5">
          <Label htmlFor="reason">
            Reason for Visit{" "}
            <span className="text-muted-foreground font-normal">
              (optional)
            </span>
          </Label>
          <Textarea
            id="reason"
            placeholder="Briefly describe the reason for your appointment..."
            rows={3}
            {...register("reason")}
          />
        </div>

        {/* New Patient Checkbox */}
        <div className="flex items-start gap-3">
          <input
            id="isNewPatient"
            type="checkbox"
            className={cn(
              "mt-0.5 size-4 shrink-0 rounded border border-input accent-primary",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            )}
            {...register("isNewPatient")}
          />
          <div>
            <Label htmlFor="isNewPatient" className="cursor-pointer">
              I am a new patient
            </Label>
            <p className="text-xs text-muted-foreground">
              Check this if you have not visited Valley View Medical before.
            </p>
          </div>
        </div>
      </form>
    </div>
  )
}

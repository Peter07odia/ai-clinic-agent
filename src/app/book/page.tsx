"use client"

import { useState, useCallback, Suspense } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { ArrowLeft, ArrowRight, Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SiteHeader } from "@/components/layout/site-header"
import { SiteFooter } from "@/components/layout/site-footer"
import { BookingStepper } from "@/components/booking/booking-stepper"
import { LocationStep } from "@/components/booking/location-step"
import { ServiceStep } from "@/components/booking/service-step"
import { TimeSlotStep } from "@/components/booking/time-slot-step"
import { PatientInfoStep } from "@/components/booking/patient-info-step"
import { BookingSummary } from "@/components/booking/booking-summary"

const PATIENT_INFO_FORM_ID = "patient-info-form"

interface PatientInfo {
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  healthCardNumber?: string
  reason?: string
  isNewPatient: boolean
}

const DEFAULT_PATIENT_INFO: PatientInfo = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  healthCardNumber: "",
  reason: "",
  isNewPatient: true,
}

function BookingPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState("")

  // Form state
  const preLocation = searchParams.get("location") ?? ""
  const preService = searchParams.get("service") ?? ""

  const [locationId, setLocationId] = useState(preLocation)
  const [serviceId, setServiceId] = useState(preService)
  const [preferredDate, setPreferredDate] = useState("")
  const [timeSlot, setTimeSlot] = useState("")
  const [patientInfo, setPatientInfo] = useState<PatientInfo>(
    DEFAULT_PATIENT_INFO
  )

  // Compute initial step from URL params
  const [currentStep, setCurrentStep] = useState(() => {
    let step = 0
    if (preLocation) step = 1
    if (preService && step >= 1) step = 2
    return step
  })

  const canContinue = useCallback(() => {
    switch (currentStep) {
      case 0:
        return !!locationId
      case 1:
        return !!serviceId
      case 2:
        return !!preferredDate && !!timeSlot
      case 3:
        return true // Validated by the form itself
      default:
        return false
    }
  }, [currentStep, locationId, serviceId, preferredDate, timeSlot])

  function handleBack() {
    setSubmitError("")
    setCurrentStep((prev) => Math.max(0, prev - 1))
  }

  function handleContinue() {
    if (currentStep < 3) {
      setCurrentStep((prev) => prev + 1)
    }
  }

  function handleEditStep(step: number) {
    setCurrentStep(step)
  }

  async function handleFinalSubmit(data: PatientInfo) {
    setPatientInfo(data)
    setIsSubmitting(true)
    setSubmitError("")

    try {
      const body = {
        locationId,
        serviceId,
        preferredDate,
        timeSlot,
        ...data,
      }

      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error ?? "Failed to submit booking")
      }

      router.push(`/book/confirmation?code=${result.confirmationCode}`)
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Something went wrong. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="flex min-h-dvh flex-col">
      <SiteHeader />

      <main className="flex-1">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {/* Page heading */}
          <div className="mb-8 text-center">
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Book an Appointment
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Complete the steps below to schedule your visit.
            </p>
          </div>

          {/* Stepper */}
          <div className="mb-8">
            <BookingStepper currentStep={currentStep} />
          </div>

          {/* Content area: steps + sidebar */}
          <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
            {/* Main step content */}
            <div>
              {currentStep === 0 && (
                <LocationStep
                  selectedLocation={locationId}
                  onSelect={setLocationId}
                />
              )}

              {currentStep === 1 && (
                <ServiceStep
                  selectedService={serviceId}
                  onSelect={setServiceId}
                />
              )}

              {currentStep === 2 && (
                <TimeSlotStep
                  selectedDate={preferredDate}
                  selectedTime={timeSlot}
                  onDateSelect={setPreferredDate}
                  onTimeSelect={setTimeSlot}
                />
              )}

              {currentStep === 3 && (
                <PatientInfoStep
                  defaultValues={patientInfo}
                  onSubmit={handleFinalSubmit}
                  formId={PATIENT_INFO_FORM_ID}
                />
              )}

              {/* Error message */}
              {submitError && (
                <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/5 p-3 text-sm text-destructive">
                  {submitError}
                </div>
              )}

              {/* Navigation buttons */}
              <div className="mt-8 flex items-center justify-between border-t pt-6">
                <Button
                  variant="outline"
                  onClick={handleBack}
                  disabled={currentStep === 0 || isSubmitting}
                >
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </Button>

                {currentStep < 3 ? (
                  <Button
                    onClick={handleContinue}
                    disabled={!canContinue()}
                  >
                    Continue
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Button>
                ) : (
                  <Button
                    type="submit"
                    form={PATIENT_INFO_FORM_ID}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2
                          className="size-4 animate-spin"
                          aria-hidden="true"
                        />
                        Submitting...
                      </>
                    ) : (
                      "Confirm Booking"
                    )}
                  </Button>
                )}
              </div>
            </div>

            {/* Summary sidebar */}
            <BookingSummary
              locationId={locationId}
              serviceId={serviceId}
              preferredDate={preferredDate}
              timeSlot={timeSlot}
              currentStep={currentStep}
              onEditStep={handleEditStep}
            />
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  )
}

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-dvh items-center justify-center">
          <Loader2 className="size-6 animate-spin text-muted-foreground" />
        </div>
      }
    >
      <BookingPageContent />
    </Suspense>
  )
}

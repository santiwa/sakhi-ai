"use client"

import { ArrowLeft } from "lucide-react"

interface OnboardingHeaderProps {
  stepNumber: number
  totalSteps: number
  stepTitle: string
  onBack: () => void
}

export function OnboardingHeader({
  stepNumber,
  totalSteps,
  stepTitle,
  onBack,
}: OnboardingHeaderProps) {
  const progressPercentage = (stepNumber / totalSteps) * 100

  return (
    <>
      {/* Top Row: Back button + Step indicator */}
      <div className="mb-6 flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
          Step {stepNumber} of {totalSteps}
        </p>

        <div className="w-16" />
      </div>

      {/* Step Progress Indicator */}
      <div className="mb-8">
        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-lavender-deep">
          {stepTitle}
        </p>
        <div className="h-1.5 w-full max-w-md rounded-full bg-lavender-accent/40 overflow-hidden">
          <div
            className="h-full bg-lavender transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
      </div>
    </>
  )
}

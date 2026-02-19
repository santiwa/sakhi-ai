'use client'

import { useState, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { ArrowLeft } from 'lucide-react'
import type { FormData } from '@/lib/meal-data'

interface IntakeFormProps {
  onSubmit: (data: FormData) => void
  onBack: () => void
}

export function IntakeForm({ onSubmit, onBack }: IntakeFormProps) {
  const [formData, setFormData] = useState<FormData>({
    age: 30,
    height: 165,
    weight: 60,
    diet: 'veg',
    healthGoal: 'energy',
    biologicalStage: 'menstruating',
    activityLevel: 'moderate',
  })

  const [step, setStep] = useState(0)

  const handleNext = useCallback(() => {
    if (step < 6) {
      setStep(step + 1)
    } else {
      onSubmit(formData)
    }
  }, [step, formData, onSubmit])

  const handlePrevious = useCallback(() => {
    if (step > 0) {
      setStep(step - 1)
    }
  }, [step])

  return (
    <main className="min-h-screen bg-lavender-light px-4 py-8">
      <div className="mx-auto max-w-2xl">
        {/* Back button */}
        <button
          onClick={onBack}
          className="mb-8 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        <div className="rounded-3xl border border-lavender-accent bg-card p-6 md:p-8">
          {/* Step 0: Age */}
          {step === 0 && (
            <>
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                How old are you?
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                This helps us personalize nutrition for your life stage
              </p>
              <input
                type="number"
                min="13"
                max="120"
                value={formData.age}
                onChange={(e) =>
                  setFormData({ ...formData, age: Number(e.target.value) })
                }
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-lg font-semibold text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-lavender"
              />
            </>
          )}

          {/* Step 1: Height */}
          {step === 1 && (
            <>
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                Your height (cm)
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                This helps calculate nutritional needs
              </p>
              <input
                type="number"
                min="140"
                max="220"
                value={formData.height}
                onChange={(e) =>
                  setFormData({ ...formData, height: Number(e.target.value) })
                }
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-lg font-semibold text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-lavender"
              />
            </>
          )}

          {/* Step 2: Weight */}
          {step === 2 && (
            <>
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                Your weight (kg)
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                This helps personalize portion sizes
              </p>
              <input
                type="number"
                min="30"
                max="200"
                step="0.5"
                value={formData.weight}
                onChange={(e) =>
                  setFormData({ ...formData, weight: Number(e.target.value) })
                }
                className="w-full rounded-2xl border border-border bg-background px-4 py-3 text-lg font-semibold text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-lavender"
              />
            </>
          )}

          {/* Step 3: Diet */}
          {step === 3 && (
            <>
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                Your diet preference
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Choose what works best for you
              </p>
              <div className="flex flex-col gap-3">
                {[
                  { value: 'veg', label: 'Vegetarian' },
                  { value: 'egg', label: 'Eggs only' },
                  { value: 'non-veg', label: 'Non-vegetarian' },
                ].map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, diet: option.value as any })
                    }
                    className={`rounded-2xl border-2 px-4 py-3 text-center font-semibold transition-all ${
                      formData.diet === option.value
                        ? 'border-lavender bg-lavender text-card'
                        : 'border-lavender-accent/40 bg-transparent text-foreground hover:border-lavender-accent'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 4: Health Goal */}
          {step === 4 && (
            <>
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                What's your main health goal?
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                This personalizes meal suggestions
              </p>
              <div className="flex flex-col gap-3">
                {[
                  'Energy',
                  'Better digestion',
                  'Strength',
                  'Hormone balance',
                  'General wellness',
                ].map((goal) => (
                  <button
                    key={goal}
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        healthGoal: goal.toLowerCase().replace(' ', '-'),
                      })
                    }
                    className={`rounded-2xl border-2 px-4 py-3 text-center font-semibold transition-all ${
                      formData.healthGoal === goal.toLowerCase().replace(' ', '-')
                        ? 'border-lavender bg-lavender text-card'
                        : 'border-lavender-accent/40 bg-transparent text-foreground hover:border-lavender-accent'
                    }`}
                  >
                    {goal}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 5: Biological Stage */}
          {step === 5 && (
            <>
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                Your current life stage
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                Helps us tailor nutrition to your body's needs
              </p>
              <div className="flex flex-col gap-3">
                {[
                  'Menstruating',
                  'Pregnant',
                  'Postpartum',
                  'Perimenopause',
                  'Menopause',
                ].map((stage) => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        biologicalStage: stage.toLowerCase(),
                      })
                    }
                    className={`rounded-2xl border-2 px-4 py-3 text-center font-semibold transition-all ${
                      formData.biologicalStage === stage.toLowerCase()
                        ? 'border-lavender bg-lavender text-card'
                        : 'border-lavender-accent/40 bg-transparent text-foreground hover:border-lavender-accent'
                    }`}
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Step 6: Activity Level */}
          {step === 6 && (
            <>
              <h2 className="mb-2 text-2xl font-bold text-foreground">
                Your activity level
              </h2>
              <p className="mb-6 text-sm text-muted-foreground">
                This helps determine your nutrition needs
              </p>
              <div className="flex flex-col gap-3">
                {[
                  'Sedentary',
                  'Light activity',
                  'Moderate',
                  'Very active',
                ].map((level) => (
                  <button
                    key={level}
                    type="button"
                    onClick={() =>
                      setFormData({
                        ...formData,
                        activityLevel: level.toLowerCase(),
                      })
                    }
                    className={`rounded-2xl border-2 px-4 py-3 text-center font-semibold transition-all ${
                      formData.activityLevel === level.toLowerCase()
                        ? 'border-lavender bg-lavender text-card'
                        : 'border-lavender-accent/40 bg-transparent text-foreground hover:border-lavender-accent'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </>
          )}

          {/* Navigation */}
          <div className="mt-8 flex gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={handlePrevious}
                className="flex-1 rounded-2xl border border-lavender/40 bg-transparent px-6 py-3 font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/30"
              >
                Back
              </button>
            )}
            <Button
              onClick={handleNext}
              className="flex-1 rounded-2xl bg-lavender py-3 font-semibold text-card hover:bg-lavender-dark"
            >
              {step < 6 ? 'Next' : 'Continue to meals'}
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}

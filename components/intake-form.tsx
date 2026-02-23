"use client"

// Force rebuild v3 - fixed nested button hydration error
import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ChevronDown, X, Loader } from "lucide-react"
import { OnboardingHeader } from "@/components/onboarding-header"
import { useAnalytics } from "@/lib/use-analytics"
import type { FormData } from "@/lib/meal-data"

interface IntakeFormProps {
  onSubmit: (data: FormData) => void
  onBack: () => void
}

const LIFE_ROLES = ["Student", "Working woman", "Non-working woman"]

const BIO_STAGES_MAP: Record<string, string[]> = {
  Student: ["Reproductive age"],
  "Working woman": [
    "Reproductive age",
    "Pregnant — Trimester 1",
    "Pregnant — Trimester 2",
    "Pregnant — Trimester 3",
    "New mother (postpartum)",
    "Perimenopause",
    "Menopause",
  ],
  "Non-working woman": [
    "Reproductive age",
    "Pregnant — Trimester 1",
    "Pregnant — Trimester 2",
    "Pregnant — Trimester 3",
    "New mother (postpartum)",
    "Perimenopause",
    "Menopause",
  ],
}

const HEALTH_CONDITIONS = [
  "None",
  "PCOS",
  "Thyroid",
  "Diabetes",
  "Hypertension",
  "Anemia",
  "Arthritis",
  "Joint pain",
]

const NUTRITION_GOALS = [
  "Weight balance",
  "Hormone support",
  "Energy boost",
  "Reduce bloating",
  "Improve digestion",
  "Blood sugar balance",
  "Anti-inflammatory support",
]

const FOOD_ALLERGIES = [
  "Dairy",
  "Eggs",
  "Nuts",
  "Gluten",
  "Sesame",
  "Shellfish",
  "Soy",
]

interface ValidationErrors {
  age?: string
  height?: string
  weight?: string
  lifeRole?: string
  biologicalStage?: string
  healthConditions?: string
  nutritionGoals?: string
  dietPreference?: string
}

function MultiSelectDropdown({
  label,
  options,
  selected,
  onChange,
  error,
}: {
  label: string
  options: string[]
  selected: string[]
  onChange: (values: string[]) => void
  error?: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  const toggleOption = useCallback(
    (option: string) => {
      if (option === "None") {
        onChange(selected.includes("None") ? [] : ["None"])
        return
      }
      const withoutNone = selected.filter((s) => s !== "None")
      if (withoutNone.includes(option)) {
        onChange(withoutNone.filter((s) => s !== option))
      } else {
        onChange([...withoutNone, option])
      }
    },
    [selected, onChange]
  )

  const removeOption = useCallback(
    (option: string) => {
      onChange(selected.filter((s) => s !== option))
    },
    [selected, onChange]
  )

  return (
    <div className="relative">
      <Label className="mb-2 block text-sm font-semibold text-foreground">
        {label}
      </Label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full min-h-11 items-center justify-between rounded-xl border bg-card px-4 py-2.5 text-left text-sm shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-lavender ${
          error ? "border-destructive" : "border-lavender/30 hover:border-lavender/50"
        }`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <div className="flex flex-1 flex-wrap gap-1.5 pr-2">
          {selected.length === 0 ? (
            <span className="text-muted-foreground">Select options...</span>
          ) : (
            selected.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1 rounded-full bg-lavender-accent px-2.5 py-0.5 text-xs font-medium text-lavender-deep"
              >
                {item}
                <div
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    e.stopPropagation()
                    removeOption(item)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.stopPropagation()
                      removeOption(item)
                    }
                  }}
                  className="ml-0.5 rounded-full p-0.5 hover:bg-lavender/30 cursor-pointer"
                  aria-label={`Remove ${item}`}
                >
                  <X className="h-3 w-3" />
                </div>
              </span>
            ))
          )}
        </div>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div
            className="absolute top-full left-0 right-0 z-50 mt-2 max-h-64 overflow-y-auto rounded-xl border border-lavender/40 bg-card p-1.5 shadow-xl"
            role="listbox"
            aria-multiselectable="true"
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={selected.includes(option)}
                onClick={() => toggleOption(option)}
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                  selected.includes(option)
                    ? "bg-lavender-accent/80 font-medium text-lavender-deep"
                    : "text-foreground hover:bg-lavender-accent/50"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    selected.includes(option)
                      ? "border-lavender bg-lavender text-card"
                      : "border-lavender/30"
                  }`}
                >
                  {selected.includes(option) && (
                    <svg
                      className="h-3 w-3"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={3}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  )}
                </span>
                {option}
              </button>
            ))}
          </div>
        </>
      )}

      {error && (
        <p className="mt-1.5 text-xs font-medium text-destructive">{error}</p>
      )}
    </div>
  )
}

function SelectDropdown({
  label,
  options,
  value,
  onChange,
  placeholder,
  error,
}: {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
  placeholder: string
  error?: string
}) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <Label className="mb-2 block text-sm font-semibold text-foreground">
        {label}
      </Label>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`flex w-full min-h-11 items-center justify-between rounded-xl border bg-card px-4 py-2.5 text-left text-sm shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-lavender ${
          error ? "border-destructive" : "border-lavender/30 hover:border-lavender/50"
        }`}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        <span className={value ? "text-foreground" : "text-muted-foreground"}>
          {value || placeholder}
        </span>
        <ChevronDown
          className={`h-4 w-4 shrink-0 text-muted-foreground transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div
            className="absolute top-full left-0 right-0 z-50 mt-2 max-h-64 overflow-y-auto rounded-xl border border-lavender/40 bg-card p-1.5 shadow-xl"
            role="listbox"
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                role="option"
                aria-selected={value === option}
                onClick={() => {
                  onChange(option)
                  setIsOpen(false)
                }}
                className={`flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors ${
                  value === option
                    ? "bg-lavender-accent/80 font-medium text-lavender-deep"
                    : "text-foreground hover:bg-lavender-accent/50"
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}

      {error && (
        <p className="mt-1.5 text-xs font-medium text-destructive">{error}</p>
      )}
    </div>
  )
}

export function IntakeForm({ onSubmit, onBack }: IntakeFormProps) {
  const [age, setAge] = useState("")
  const [height, setHeight] = useState("")
  const [weight, setWeight] = useState("")
  const [lifeRole, setLifeRole] = useState("")
  const [biologicalStage, setBiologicalStage] = useState("")
  const [healthConditions, setHealthConditions] = useState<string[]>([])
  const [nutritionGoals, setNutritionGoals] = useState<string[]>([])
  const [dietPreference, setDietPreference] = useState("")
  const [foodAllergies, setFoodAllergies] = useState<string[]>([])
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const { trackEvent } = useAnalytics()

  const handleHealthConditionChange = (values: string[]) => {
    setHealthConditions(values)
    if (values.length > 0 && !values.includes("None")) {
      trackEvent("condition_selected", {
        condition: values[values.length - 1] || null,
      })
    }
  }

  const handleDietPreferenceChange = (value: string) => {
    setDietPreference(value)
    trackEvent("diet_pref_selected", {
      diet_pref: value || null,
    })
  }

  const handleNutritionGoalsChange = (values: string[]) => {
    setNutritionGoals(values)
    if (values.length > 0) {
      trackEvent("goal_selected", {
        goal: values[values.length - 1] || null,
      })
    }
  }

  const bioStageOptions = lifeRole ? BIO_STAGES_MAP[lifeRole] || [] : []

  const handleLifeRoleChange = (value: string) => {
    setLifeRole(value)
    setBiologicalStage("")
  }

  const validate = (): boolean => {
    const newErrors: ValidationErrors = {}
    const ageNum = parseInt(age)
    const heightNum = parseInt(height)
    const weightNum = parseInt(weight)

    if (!age || isNaN(ageNum) || ageNum < 15 || ageNum > 65) {
      newErrors.age = "Age must be between 15 and 65"
    }
    if (!height || isNaN(heightNum) || heightNum < 130 || heightNum > 170) {
      newErrors.height = "Height must be between 130 and 170 cm"
    }
    if (!weight || isNaN(weightNum) || weightNum < 40 || weightNum > 140) {
      newErrors.weight = "Weight must be between 40 and 140 kg"
    }
    if (!lifeRole) {
      newErrors.lifeRole = "Please select your life stage"
    }
    if (!biologicalStage) {
      newErrors.biologicalStage = "Please select your biological stage"
    }
    if (healthConditions.length === 0) {
      newErrors.healthConditions = "Please select at least one option"
    }
    if (nutritionGoals.length === 0) {
      newErrors.nutritionGoals = "Please select at least one goal"
    }
    if (!dietPreference) {
      newErrors.dietPreference = "Please select your diet preference"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async () => {
    if (!validate()) return

    setIsSubmitting(true)
    try {
      await new Promise((resolve) => setTimeout(resolve, 600))
      
      // Calculate BMI tier for analytics
      const heightInMeters = parseInt(height) / 100
      const bmi = parseInt(weight) / (heightInMeters * heightInMeters)
      let bmi_bucket = "normal"
      if (bmi < 18.5) bmi_bucket = "underweight"
      else if (bmi < 25) bmi_bucket = "normal"
      else if (bmi < 30) bmi_bucket = "overweight"
      else bmi_bucket = "obese"
      
      // Track intake_completed event BEFORE navigation
      trackEvent("intake_completed", {
        diet_pref: dietPreference || null,
        condition: healthConditions[0] || null,
        goal: nutritionGoals[0] || null,
        stage: biologicalStage || null,
        bmi_bucket,
      })
      
      // Then navigate
      onSubmit({
        age: parseInt(age),
        height: parseInt(height),
        weight: parseInt(weight),
        lifeRole,
        biologicalStage,
        healthConditions,
        nutritionGoals,
        dietPreference,
        foodAllergies,
      })
    } finally {
      setIsSubmitting(false)
    }
  }
  return (
    <main className="min-h-screen bg-lavender-light px-4 py-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        {/* Onboarding Header */}
        <OnboardingHeader
          stepNumber={1}
          totalSteps={3}
          stepTitle="STEP 1 OF 3 — ABOUT YOUR BODY"
          onBack={onBack}
        />

        {/* Card */}
        <div className="rounded-3xl bg-card p-6 shadow-sm md:p-10">
          <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl text-balance">
            Tell us about you
          </h2>
          <p className="mb-2 text-sm text-muted-foreground leading-relaxed">
            We will use this to create meal suggestions tailored to your unique needs.
          </p>
          <p className="mb-10 text-xs text-muted-foreground/70 leading-relaxed">
            This plan is educational and not medical advice. Always consult a qualified professional for medical conditions.
          </p>

          <div className="flex flex-col gap-8">
            {/* SECTION A - Basic Details */}
            <section className="rounded-2xl bg-lavender-accent/20 border border-lavender-accent/40 p-5">
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-lavender-deep">
                Basic Details
              </h3>
              <div className="grid gap-5 md:grid-cols-3">
                <div>
                  <Label
                    htmlFor="age"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    Age
                  </Label>
                  <Input
                    id="age"
                    type="number"
                    placeholder="e.g. 28"
                    min={15}
                    max={65}
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    disabled={isSubmitting}
                    className={`rounded-xl border bg-card shadow-sm ${
                      errors.age ? "border-destructive" : "border-lavender/30"
                    }`}
                  />
                  {errors.age && (
                    <p className="mt-1.5 text-xs font-medium text-destructive">
                      {errors.age}
                    </p>
                  )}
                </div>
                <div>
                  <Label
                    htmlFor="height"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    Height (cm)
                  </Label>
                  <Input
                    id="height"
                    type="number"
                    placeholder="e.g. 160"
                    min={130}
                    max={170}
                    value={height}
                    onChange={(e) => setHeight(e.target.value)}
                    disabled={isSubmitting}
                    className={`rounded-xl border bg-card shadow-sm ${
                      errors.height ? "border-destructive" : "border-lavender/30"
                    }`}
                  />
                  {errors.height && (
                    <p className="mt-1.5 text-xs font-medium text-destructive">
                      {errors.height}
                    </p>
                  )}
                </div>
                <div>
                  <Label
                    htmlFor="weight"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    Weight (kg)
                  </Label>
                  <Input
                    id="weight"
                    type="number"
                    placeholder="e.g. 58"
                    min={40}
                    max={140}
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    disabled={isSubmitting}
                    className={`rounded-xl border bg-card shadow-sm ${
                      errors.weight ? "border-destructive" : "border-lavender/30"
                    }`}
                  />
                  {errors.weight && (
                    <p className="mt-1.5 text-xs font-medium text-destructive">
                      {errors.weight}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* SECTION B - Health Goals */}
            <section className="rounded-2xl bg-lavender-accent/20 border border-lavender-accent/40 p-5">
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-lavender-deep">
                Health Goals
              </h3>
          <MultiSelectDropdown
            label="Which nutrition goals resonate with you? (Select up to 3)"
            options={NUTRITION_GOALS}
            selected={nutritionGoals}
            onChange={handleNutritionGoalsChange}
            error={errors.nutritionGoals}
          />
            </section>

            {/* SECTION C - Health Conditions */}
            <section className="rounded-2xl bg-lavender-accent/20 border border-lavender-accent/40 p-5">
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-lavender-deep">
                Health Conditions
              </h3>
          <MultiSelectDropdown
            label="Any health conditions? (Select all that apply)"
            options={HEALTH_CONDITIONS}
            selected={healthConditions}
            onChange={handleHealthConditionChange}
            error={errors.healthConditions}
          />
            </section>

            {/* SECTION D - Biological Stage */}
            <section className="rounded-2xl bg-lavender-accent/20 border border-lavender-accent/40 p-5">
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-lavender-deep">
                Biological Stage
              </h3>
              <div className="grid gap-5 md:grid-cols-2">
                <SelectDropdown
                  label="I am"
                  options={LIFE_ROLES}
                  value={lifeRole}
                  onChange={handleLifeRoleChange}
                  placeholder="Select your role..."
                  error={errors.lifeRole}
                />
                <SelectDropdown
                  label="Currently in"
                  options={bioStageOptions}
                  value={biologicalStage}
                  onChange={setBiologicalStage}
                  placeholder={
                    lifeRole
                      ? "Select your stage..."
                      : "Select role first..."
                  }
                  error={errors.biologicalStage}
                />
              </div>
            </section>

            {/* SECTION E - Dietary Preferences */}
            <section className="rounded-2xl bg-lavender-accent/20 border border-lavender-accent/40 p-5">
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-lavender-deep">
                Dietary Preferences
              </h3>
              <div>
                <Label className="mb-3 block text-sm font-semibold text-foreground">
                  I prefer
                </Label>
                <RadioGroup
                  value={dietPreference}
                  onValueChange={handleDietPreferenceChange}
                  className="flex gap-3"
                >
                  {["Vegetarian", "Non-vegetarian"].map((option) => (
                    <label
                      key={option}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                        dietPreference === option
                          ? "border-lavender bg-lavender-accent/50 text-lavender-deep shadow-sm"
                          : "border-lavender/30 bg-lavender-accent/30 text-foreground hover:border-lavender/50"
                      }`}
                    >
                      <RadioGroupItem value={option} className="sr-only" />
                      <span
                        className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full border-2 ${
                          dietPreference === option
                            ? "border-lavender"
                            : "border-muted-foreground/40"
                        }`}
                      >
                        {dietPreference === option && (
                          <span className="h-2 w-2 rounded-full bg-lavender" />
                        )}
                      </span>
                      {option}
                    </label>
                  ))}
                </RadioGroup>
                {errors.dietPreference && (
                  <p className="mt-1.5 text-xs font-medium text-destructive">
                    {errors.dietPreference}
                  </p>
                )}
              </div>
            </section>

            {/* SECTION F - Allergies & Restrictions */}
            <section className="rounded-2xl bg-lavender-accent/20 border border-lavender-accent/40 p-5">
              <h3 className="mb-5 text-sm font-bold uppercase tracking-wider text-lavender-deep">
                Allergies & Restrictions
              </h3>
              <div>
                <Label className="mb-3 block text-sm font-semibold text-foreground">
                  Food allergies (optional)
                </Label>
                <div className="flex flex-wrap gap-2">
                  {FOOD_ALLERGIES.map((allergy) => (
                    <button
                      key={allergy}
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => {
                        if (foodAllergies.includes(allergy)) {
                          setFoodAllergies(
                            foodAllergies.filter((a) => a !== allergy)
                          )
                        } else {
                          setFoodAllergies([...foodAllergies, allergy])
                        }
                      }}
                      className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                        foodAllergies.includes(allergy)
                          ? "border-lavender bg-lavender text-card"
                          : "border-lavender/30 bg-lavender-accent/30 text-foreground hover:border-lavender/50"
                      } disabled:opacity-50`}
                    >
                      {allergy}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Progress Reassurance */}
            <div className="mt-6 rounded-xl bg-lavender-accent/30 border border-lavender-accent/50 p-4">
              <p className="text-xs md:text-sm text-lavender-deep leading-relaxed">
                Your meals will be tailored to your body, health conditions and life stage.
              </p>
            </div>

            {/* Submit button */}
            <Button
              onClick={handleSubmit}
              disabled={isSubmitting}
              size="lg"
              className="mt-6 w-full gap-2 rounded-2xl bg-lavender-deep py-7 text-base font-bold text-card hover:bg-lavender-deep/90"
            >
              {isSubmitting ? (
                <>
                  <Loader className="h-4 w-4 animate-spin" />
                  Creating your profile...
                </>
              ) : (
                "Continue to meal preferences"
              )}
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}

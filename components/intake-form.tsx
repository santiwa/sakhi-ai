"use client"

import { useState, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { ArrowLeft, ChevronDown, X } from "lucide-react"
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

interface ValidationErrors {
  age?: string
  height?: string
  weight?: string
  lifeRole?: string
  biologicalStage?: string
  healthConditions?: string
  nutritionGoals?: string
  dietPreference?: string
  planDuration?: string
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
        className={`flex w-full min-h-11 items-center justify-between rounded-xl border bg-card px-4 py-2.5 text-left text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-lavender ${
          error ? "border-destructive" : "border-border"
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
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    removeOption(item)
                  }}
                  className="ml-0.5 rounded-full p-0.5 hover:bg-lavender/30"
                  aria-label={`Remove ${item}`}
                >
                  <X className="h-3 w-3" />
                </button>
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
            className="absolute z-50 mt-1 w-full rounded-xl border border-border bg-card p-1.5 shadow-lg"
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
                className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-lavender-light ${
                  selected.includes(option)
                    ? "bg-lavender-accent/60 font-medium text-lavender-deep"
                    : "text-foreground"
                }`}
              >
                <span
                  className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border ${
                    selected.includes(option)
                      ? "border-lavender bg-lavender text-card"
                      : "border-border"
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
        className={`flex w-full min-h-11 items-center justify-between rounded-xl border bg-card px-4 py-2.5 text-left text-sm shadow-sm transition-colors focus:outline-none focus:ring-2 focus:ring-lavender ${
          error ? "border-destructive" : "border-border"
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
            className="absolute z-50 mt-1 w-full rounded-xl border border-border bg-card p-1.5 shadow-lg"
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
                className={`flex w-full items-center rounded-lg px-3 py-2 text-sm transition-colors hover:bg-lavender-light ${
                  value === option
                    ? "bg-lavender-accent/60 font-medium text-lavender-deep"
                    : "text-foreground"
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
  const [foodAllergies, setFoodAllergies] = useState("")
  const [planDuration, setPlanDuration] = useState<number>(0)
  const [errors, setErrors] = useState<ValidationErrors>({})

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
    if (planDuration === 0) {
      newErrors.planDuration = "Please select a plan duration"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return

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
      planDuration,
    })
  }

  return (
    <main className="min-h-screen bg-lavender-light px-4 py-8">
      <div className="mx-auto max-w-2xl">
        {/* Back button */}
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {/* Card */}
        <div className="rounded-3xl bg-card p-6 shadow-sm md:p-10">
          <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl text-balance">
            Tell us about you
          </h2>
          <p className="mb-2 text-sm text-muted-foreground leading-relaxed">
            We will use this to create a nutrition plan tailored to your unique needs.
          </p>
          <p className="mb-8 text-xs text-muted-foreground/70 leading-relaxed">
            This plan is educational and not medical advice. Always consult a qualified professional for medical conditions.
          </p>

          <div className="flex flex-col gap-8">
            {/* SECTION A - Basic Info */}
            <section>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                Basic Info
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
                    className={`rounded-xl border bg-card shadow-sm ${
                      errors.age ? "border-destructive" : "border-border"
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
                    className={`rounded-xl border bg-card shadow-sm ${
                      errors.height ? "border-destructive" : "border-border"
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
                    className={`rounded-xl border bg-card shadow-sm ${
                      errors.weight ? "border-destructive" : "border-border"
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

            {/* SECTION B - Life Stage */}
            <section>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                Life Stage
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
                  label="Biological stage"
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

            {/* SECTION C - Health Conditions */}
            <section>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                Health Conditions
              </h3>
              <MultiSelectDropdown
                label="Select any conditions that apply"
                options={HEALTH_CONDITIONS}
                selected={healthConditions}
                onChange={setHealthConditions}
                error={errors.healthConditions}
              />
            </section>

            {/* SECTION D - Nutrition Goals */}
            <section>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                Nutrition Goals
              </h3>
              <MultiSelectDropdown
                label="What are you looking to achieve?"
                options={NUTRITION_GOALS}
                selected={nutritionGoals}
                onChange={setNutritionGoals}
                error={errors.nutritionGoals}
              />
            </section>

            {/* SECTION E - Diet */}
            <section>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                Diet
              </h3>
              <div className="flex flex-col gap-5">
                <div>
                  <Label className="mb-3 block text-sm font-semibold text-foreground">
                    Diet preference
                  </Label>
                  <RadioGroup
                    value={dietPreference}
                    onValueChange={setDietPreference}
                    className="flex gap-4"
                  >
                    {["Vegetarian", "Non-vegetarian"].map((option) => (
                      <label
                        key={option}
                        className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-medium transition-all ${
                          dietPreference === option
                            ? "border-lavender bg-lavender-accent/50 text-lavender-deep shadow-sm"
                            : "border-border bg-card text-foreground hover:border-lavender/50"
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
                <div>
                  <Label
                    htmlFor="allergies"
                    className="mb-2 block text-sm font-semibold text-foreground"
                  >
                    Food allergies (optional)
                  </Label>
                  <Input
                    id="allergies"
                    type="text"
                    placeholder="e.g. dairy, nuts, gluten..."
                    value={foodAllergies}
                    onChange={(e) => setFoodAllergies(e.target.value)}
                    className="rounded-xl border border-border bg-card shadow-sm"
                  />
                </div>
              </div>
            </section>

            {/* SECTION F - Plan Duration */}
            <section>
              <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                Plan Duration
              </h3>
              <Label className="mb-3 block text-sm font-semibold text-foreground">
                How many days?
              </Label>
              <div className="grid grid-cols-3 gap-3">
                {[1, 3, 7].map((days) => (
                  <button
                    key={days}
                    type="button"
                    onClick={() => setPlanDuration(days)}
                    className={`flex flex-col items-center justify-center rounded-2xl border-2 px-4 py-5 text-center transition-all ${
                      planDuration === days
                        ? "border-lavender bg-lavender-accent/50 shadow-md"
                        : "border-border bg-card hover:border-lavender/50 hover:shadow-sm"
                    }`}
                  >
                    <span
                      className={`text-2xl font-bold ${
                        planDuration === days
                          ? "text-lavender-deep"
                          : "text-foreground"
                      }`}
                    >
                      {days}
                    </span>
                    <span
                      className={`text-xs font-medium ${
                        planDuration === days
                          ? "text-lavender-dark"
                          : "text-muted-foreground"
                      }`}
                    >
                      {days === 1 ? "day" : "days"}
                    </span>
                  </button>
                ))}
              </div>
              {errors.planDuration && (
                <p className="mt-1.5 text-xs font-medium text-destructive">
                  {errors.planDuration}
                </p>
              )}
            </section>

            {/* Submit */}
            <Button
              onClick={handleSubmit}
              size="lg"
              className="w-full rounded-2xl bg-lavender py-6 text-base font-semibold text-card shadow-lg transition-all hover:bg-lavender-dark hover:shadow-xl"
            >
              Generate my meal plan
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}

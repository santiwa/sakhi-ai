"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { OnboardingHeader } from "@/components/onboarding-header"
import { Clock, Heart, BookOpen } from "lucide-react"
import { generateMealSuggestions } from "@/lib/meal-data"
import type { FormData, Recipe } from "@/lib/meal-data"

interface MealTypeSelectorProps {
  formData: FormData
  onSelectMeal: (meal: Recipe, mealType: string) => void
  onBack: () => void
}

const MEAL_TYPES = [
  {
    type: "breakfast",
    label: "Breakfast",
    description: "Start your day right",
    icon: "🌅",
  },
  {
    type: "lunch",
    label: "Lunch",
    description: "Midday nourishment",
    icon: "🍛",
  },
  {
    type: "dinner",
    label: "Dinner",
    description: "Evening meal",
    icon: "🌙",
  },
  {
    type: "snack",
    label: "Snack",
    description: "Quick energy boost",
    icon: "🥜",
  },
]

export function MealTypeSelector({
  formData,
  onSelectMeal,
  onBack,
}: MealTypeSelectorProps) {
  const [selectedMealType, setSelectedMealType] = useState<string | null>(null)
  const [suggestions, setSuggestions] = useState<Recipe[]>([])
  const [isLoading, setIsLoading] = useState(false)

  const handleSelectMealType = async (mealType: string) => {
    setSelectedMealType(mealType)
    setIsLoading(true)
    
    // Simulate loading delay for better UX
    await new Promise((resolve) => setTimeout(resolve, 600))
    
    const meals = generateMealSuggestions(
      formData,
      mealType as "breakfast" | "lunch" | "dinner" | "snack",
      3
    )
    setSuggestions(meals)
    setIsLoading(false)
  }

  const handleBackFromSuggestions = () => {
    setSelectedMealType(null)
    setSuggestions([])
  }

  if (selectedMealType && !isLoading) {
    const mealTypeLabel =
      MEAL_TYPES.find((m) => m.type === selectedMealType)?.label ||
      selectedMealType

    return (
      <main className="min-h-screen bg-lavender-light px-4 py-8 md:py-12">
        <div className="mx-auto max-w-2xl">
          {/* Onboarding Header */}
          <OnboardingHeader
            stepNumber={2}
            totalSteps={3}
            stepTitle="STEP 2 OF 3 — FOOD PREFERENCES"
            onBack={handleBackFromSuggestions}
          />

          {/* Card */}
          <div className="rounded-3xl bg-card p-6 shadow-sm md:p-10">
            <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl text-balance">
              Choose your {mealTypeLabel.toLowerCase()}
            </h2>
            <p className="mb-8 text-sm text-muted-foreground">
              Personalized options based on your profile
            </p>
            {suggestions.map((meal, idx) => (
              <button
                key={meal.id}
                onClick={() => onSelectMeal(meal, selectedMealType)}
                className="flex items-start gap-4 rounded-2xl border border-lavender/30 bg-card p-4 text-left transition-all hover:border-lavender hover:shadow-md"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src="/images/meal-placeholder.jpg"
                    alt={meal.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-foreground">{meal.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {meal.note}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {meal.benefits.slice(0, 2).map((benefit) => (
                      <span
                        key={benefit}
                        className="inline-block rounded-full bg-lavender-accent/40 px-2 py-0.5 text-[10px] font-medium text-lavender-deep"
                      >
                        {benefit}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-lavender-light px-4 py-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        {/* Onboarding Header */}
        <OnboardingHeader
          stepNumber={2}
          totalSteps={3}
          stepTitle="STEP 2 OF 3 — FOOD PREFERENCES"
          onBack={onBack}
        />

        {/* Card */}
        <div className="rounded-3xl bg-card p-6 shadow-sm md:p-10">
          <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl text-balance">
            What are you hungry for?
          </h2>
          <p className="mb-10 text-sm text-muted-foreground">
            Choose a meal type to get personalized suggestions
          </p>
          {MEAL_TYPES.map((mealType) => (
            <button
              key={mealType.type}
              onClick={() => handleSelectMealType(mealType.type)}
              disabled={isLoading}
              className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-lavender/30 bg-card p-4 text-center transition-all hover:border-lavender hover:shadow-md disabled:opacity-50 md:p-6"
            >
              <div className="text-3xl md:text-4xl">{mealType.icon}</div>
              <div>
                <h3 className="font-bold text-foreground">{mealType.label}</h3>
                <p className="text-xs text-muted-foreground">
                  {mealType.description}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </main>
  )
}

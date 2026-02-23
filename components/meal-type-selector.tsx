"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { OnboardingHeader } from "@/components/onboarding-header"
import { Clock, UtensilsCrossed, Moon, Leaf } from "lucide-react"
import { generateMealSuggestions, resetRegenerationState, getMealImage } from "@/lib/meal-data"
import { getPersonalizedServing, generateMealExplanation, getPersonalizedTags } from "@/lib/personalization"
import { useAnalytics } from "@/lib/use-analytics"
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
    subtext: "Start your day right",
    icon: Clock,
  },
  {
    type: "lunch",
    label: "Lunch",
    subtext: "Balanced nourishment",
    icon: UtensilsCrossed,
  },
  {
    type: "dinner",
    label: "Dinner",
    subtext: "Light & satisfying",
    icon: Moon,
  },
  {
    type: "snack",
    label: "Snack",
    subtext: "Quick energy",
    icon: Leaf,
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
  const [regenerationCount, setRegenerationCount] = useState(0)
  const MAX_REGENERATIONS = 3
  const { trackEvent } = useAnalytics()
  const [analyticsTracked, setAnalyticsTracked] = useState(false)

  // Track meal_suggestions_viewed when meal type is selected
  useEffect(() => {
    if (!analyticsTracked && selectedMealType && !isLoading) {
      console.log("[v0] meal_suggestions_viewed event firing", {
        meal_time: selectedMealType,
        diet_pref: formData?.dietPreference || null,
        condition: formData?.healthConditions?.[0] || null,
      })
      trackEvent("meal_suggestions_viewed", {
        meal_time: selectedMealType,
        diet_pref: formData?.dietPreference || null,
        condition: formData?.healthConditions?.[0] || null,
      })
      setAnalyticsTracked(true)
    }
  }, [selectedMealType, isLoading, analyticsTracked, trackEvent, formData])

  const handleSelectMealType = async (mealType: string) => {
    setSelectedMealType(mealType)
    setIsLoading(true)
    setRegenerationCount(0)
    resetRegenerationState()
    
    await new Promise((resolve) => setTimeout(resolve, 600))
    
    const meals = generateMealSuggestions(
      formData,
      mealType as "breakfast" | "lunch" | "dinner" | "snack" | "dessert",
      3
    )

    setSuggestions(meals)
    setIsLoading(false)
  }

  const handleMealClick = (meal: Recipe, mealType: string) => {
    // Track meal_detail_viewed BEFORE navigation
    console.log("[v0] meal_detail_viewed event firing", {
      meal_name: meal?.name || null,
      meal_time: mealType || null,
      diet_pref: formData?.dietPreference || null,
      condition: formData?.healthConditions?.[0] || null,
    })
    trackEvent("meal_detail_viewed", {
      meal_name: meal?.name || null,
      meal_time: mealType || null,
      diet_pref: formData?.dietPreference || null,
      condition: formData?.healthConditions?.[0] || null,
    })
    
    // Then navigate
    onSelectMeal(meal, mealType)
  }

  const handleRegenerateMeals = async () => {
    if (regenerationCount >= MAX_REGENERATIONS || !selectedMealType) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 600))

    const meals = generateMealSuggestions(
      formData,
      selectedMealType as "breakfast" | "lunch" | "dinner" | "snack" | "dessert",
      3
    )

    setSuggestions(meals)
    setRegenerationCount(regenerationCount + 1)
    setIsLoading(false)
  }

  const handleBackFromSuggestions = () => {
    setSelectedMealType(null)
    setSuggestions([])
    setRegenerationCount(0)
  }

  // Screen 4 - Meal Options
  if (selectedMealType && !isLoading) {
    const mealTypeLabel =
      MEAL_TYPES.find((m) => m.type === selectedMealType)?.label ||
      selectedMealType

    return (
      <main className="min-h-screen bg-lavender-light px-4 py-8 md:py-12">
        <div className="mx-auto max-w-2xl">
          <OnboardingHeader
            stepNumber={3}
            totalSteps={4}
            stepTitle="STEP 3 OF 4 — MEAL SELECTION"
            onBack={handleBackFromSuggestions}
          />

          <div className="rounded-3xl bg-card p-6 shadow-lg md:p-10">
            <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl text-balance">
              Choose your {mealTypeLabel.toLowerCase()}
            </h2>
            
            {/* Personalization Logic Line */}
            <p className="text-xs text-muted-foreground mb-4">
              Because you selected: {formData.dietPreference} + {formData.healthConditions.join(", ")} + {formData.nutritionGoals.join(", ")}
            </p>

            {/* Result Preview Sentence */}
            <p className="text-sm font-medium text-foreground mb-6">
              Your Sakhi plan includes 42 hormone-balanced Indian meals tailored to you.
            </p>

            <div className="flex flex-col gap-4">
              {suggestions.map((meal) => {
                return (
                  <button
                    key={meal.id}
                    onClick={() => handleMealClick(meal, selectedMealType)}
                    className="group flex items-start gap-4 rounded-xl border border-lavender/40 bg-white p-4 text-left transition-all hover:border-lavender hover:shadow-md active:scale-95"
                  >
                    <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-xl">
                      <Image
                        src={getMealImage(meal)}
                        alt={meal.name}
                        fill
                        className="object-cover"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-foreground text-base">
                        {meal.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                        {meal.note}
                      </p>

                      {/* Nutrition Block */}
                      <div className="mt-3 grid grid-cols-4 gap-2 text-[11px]">
                        <div className="rounded bg-lavender-accent/30 px-1.5 py-1">
                          <div className="font-semibold text-lavender-deep">
                            {meal.nutrition.calories}
                          </div>
                          <div className="text-muted-foreground">cal</div>
                        </div>
                        <div className="rounded bg-lavender-accent/30 px-1.5 py-1">
                          <div className="font-semibold text-lavender-deep">
                            {meal.nutrition.protein}g
                          </div>
                          <div className="text-muted-foreground">protein</div>
                        </div>
                        <div className="rounded bg-lavender-accent/30 px-1.5 py-1">
                          <div className="font-semibold text-lavender-deep">
                            {meal.nutrition.iron}mg
                          </div>
                          <div className="text-muted-foreground">iron</div>
                        </div>
                        <div className="rounded bg-lavender-accent/30 px-1.5 py-1">
                          <div className="font-semibold text-lavender-deep">
                            {meal.nutrition.calcium}mg
                          </div>
                          <div className="text-muted-foreground">calcium</div>
                        </div>
                      </div>

                      {/* Personalized Serving Size */}
                      <div className="mt-2 text-xs text-muted-foreground">
                        Serving: {getPersonalizedServing(meal, formData)}
                      </div>

                      {/* Personalized Tags Based on User Conditions */}
                      <div className="mt-2.5 flex flex-wrap gap-1">
                        {getPersonalizedTags(meal, formData).map((tag) => (
                          <span
                            key={tag}
                            className="inline-block rounded-full bg-pink-100/60 px-2 py-0.5 text-[10px] font-medium text-pink-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Regenerate Button */}
            <div className="mt-8 flex items-center gap-4">
              <button
                onClick={handleRegenerateMeals}
                disabled={regenerationCount >= MAX_REGENERATIONS || isLoading}
                className={`px-6 py-2.5 rounded-lg font-medium text-sm transition-all ${
                  regenerationCount >= MAX_REGENERATIONS
                    ? "bg-gray-200 text-gray-500 cursor-not-allowed opacity-50"
                    : "bg-lavender text-white hover:bg-lavender-deep active:scale-95"
                }`}
              >
                Regenerate meals
              </button>
              <span className="text-sm text-muted-foreground">
                Regenerations left: {MAX_REGENERATIONS - regenerationCount}
              </span>
            </div>
          </div>
        </div>
      </main>
    )
  }

  // Screen 3 - Meal Type Selector
  return (
    <main className="min-h-screen bg-lavender-light px-4 py-8 md:py-12">
      <div className="mx-auto max-w-xl">
        <OnboardingHeader
          stepNumber={2}
          totalSteps={4}
          stepTitle="STEP 2 OF 4 — MEAL TYPE"
          onBack={onBack}
        />

        <div className="rounded-3xl bg-card p-6 shadow-lg md:p-10">
          <h2 className="mb-2 text-2xl font-bold text-foreground md:text-3xl text-balance">
            What are you hungry for?
          </h2>
          <p className="mb-8 text-sm text-muted-foreground">
            Choose a meal type to get personalized Indian suggestions
          </p>

          <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {MEAL_TYPES.map((mealType) => {
              const Icon = mealType.icon
              return (
                <button
                  key={mealType.type}
                  onClick={() => handleSelectMealType(mealType.type)}
                  disabled={isLoading}
                  className="group flex flex-col items-center justify-center gap-3 rounded-2xl border border-lavender/40 bg-white p-4 text-center transition-all hover:border-lavender hover:shadow-md hover:bg-lavender-accent/20 active:scale-95 disabled:opacity-50"
                >
                  <Icon className="h-8 w-8 text-lavender" />
                  <div>
                    <h3 className="font-bold text-foreground text-sm">
                      {mealType.label}
                    </h3>
                    <p className="text-[11px] text-muted-foreground">
                      {mealType.subtext}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* The Sakhi Nutrition Intelligence */}
          <div className="mt-10 pt-8 border-t border-lavender/20">
            <h3 className="text-lg font-bold text-foreground mb-4">
              The Sakhi Nutrition Intelligence
            </h3>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Built on Indian nutrition science</li>
              <li>• Condition-specific food mapping</li>
              <li>• Hormone-supportive nutrient logic</li>
              <li>• Indian regional meal dataset</li>
            </ul>
            <p className="text-xs text-muted-foreground mt-3 italic">
              AI uses your diet, health needs, and goals to recommend supportive meals.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}

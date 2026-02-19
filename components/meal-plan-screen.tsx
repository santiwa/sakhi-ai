'use client'

import { useState, useCallback } from 'react'
import { toast } from 'sonner'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import {
  ArrowLeft,
  ChefHat,
  MapPin,
  Users,
  ShoppingCart,
  ExternalLink,
  ChevronDown,
  RefreshCw,
} from 'lucide-react'
import type { FormData, Meal } from '@/lib/meal-data'
import { getMealSuggestions } from '@/lib/meal-data'

interface MealPlanScreenProps {
  formData: FormData
  mealTime: string
  onBack: () => void
  onSelectNewMealTime: () => void
}

export function MealPlanScreen({
  formData,
  mealTime,
  onBack,
  onSelectNewMealTime,
}: MealPlanScreenProps) {
  const [meals, setMeals] = useState<Meal[]>(() =>
    getMealSuggestions(mealTime, formData.diet)
  )

  const handleRefresh = useCallback(() => {
    const newMeals = getMealSuggestions(mealTime, formData.diet)
    setMeals(newMeals)
    toast.success('Fresh options ready!')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [mealTime, formData.diet])

  const mealTimeLabel =
    mealTime.charAt(0).toUpperCase() + mealTime.slice(1)

  return (
    <main className="min-h-screen bg-lavender-light px-4 py-8">
      <div className="mx-auto max-w-3xl">
        {/* Back button */}
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </button>

        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl text-balance">
            {mealTimeLabel} options for you
          </h1>
          <p className="text-sm text-muted-foreground">
            3 personalized meals tailored to your profile
          </p>
        </div>

        {/* Meal Cards */}
        <div className="flex flex-col gap-5">
          {meals.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <Button
            onClick={handleRefresh}
            size="lg"
            className="w-full max-w-md rounded-2xl bg-lavender py-6 text-base font-semibold text-card shadow-lg transition-all hover:bg-lavender-dark hover:shadow-xl"
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Show different options
          </Button>

          <button
            onClick={onSelectNewMealTime}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Choose a different meal time
          </button>
        </div>
      </div>
    </main>
  )
}

/* ------------------------------------------------------------------ */
/*  Meal Card                                                          */
/* ------------------------------------------------------------------ */

type ExpandedPanel = 'cook' | 'order' | null

function MealCard({ meal }: { meal: Meal }) {
  const [expanded, setExpanded] = useState<ExpandedPanel>(null)
  const [servings, setServings] = useState(1)
  const [unitMode, setUnitMode] = useState<'gms' | 'cups'>('gms')

  const toggle = (panel: ExpandedPanel) => {
    setExpanded((prev) => (prev === panel ? null : panel))
  }

  const blinkitUrl = `https://blinkit.com/s/?q=${encodeURIComponent(
    meal.name + ' ingredients'
  )}`
  const zeptoUrl = `https://www.zeptoapp.com/search?query=${encodeURIComponent(
    meal.name + ' ingredients'
  )}`
  const zomatoUrl = `https://www.zomato.com/search?q=${encodeURIComponent(
    meal.name
  )}`
  const swiggyUrl = `https://www.swiggy.com/search?query=${encodeURIComponent(
    meal.name
  )}`

  const ingredientsToDisplay =
    unitMode === 'gms' ? meal.ingredients_gms : meal.ingredients_cups

  return (
    <div className="overflow-hidden rounded-3xl border border-lavender-accent/60 bg-card shadow-sm transition-all">
      {/* Main card content */}
      <div className="flex items-start gap-3.5 p-5">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
          <Image
            src={meal.image}
            alt={meal.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-foreground leading-snug md:text-base">
            {meal.name}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
            {meal.benefit}
          </p>
          <div className="mt-1.5 flex flex-wrap gap-1">
            {meal.nutritionTags.map((tag) => (
              <span
                key={tag}
                className="inline-block rounded-full bg-lavender-accent/50 px-2 py-0.5 text-[10px] font-medium text-lavender-deep"
              >
                {tag}
              </span>
            ))}
          </div>
          <p className="mt-1 text-[11px] italic text-muted-foreground/70">
            {meal.personaNote}
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2.5 border-t border-border/50 px-5 py-3">
        <button
          onClick={() => toggle('cook')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
            expanded === 'cook'
              ? 'bg-lavender text-card shadow-sm'
              : 'bg-lavender-accent/50 text-lavender-deep hover:bg-lavender-accent'
          }`}
        >
          <ChefHat className="h-3.5 w-3.5" />
          Cook at home
          <ChevronDown
            className={`h-3 w-3 transition-transform ${
              expanded === 'cook' ? 'rotate-180' : ''
            }`}
          />
        </button>
        <button
          onClick={() => toggle('order')}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
            expanded === 'order'
              ? 'bg-lavender text-card shadow-sm'
              : 'bg-lavender-accent/50 text-lavender-deep hover:bg-lavender-accent'
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          Order nearby
          <ChevronDown
            className={`h-3 w-3 transition-transform ${
              expanded === 'order' ? 'rotate-180' : ''
            }`}
          />
        </button>
      </div>

      {/* Cook Panel */}
      {expanded === 'cook' && (
        <div className="border-t border-border/50 bg-lavender-light/50 px-5 py-5">
          <h4 className="mb-3 text-sm font-bold text-foreground">
            Ingredients
          </h4>

          {/* Servings selector */}
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Users className="h-4 w-4 text-lavender-dark" />
              <span className="text-xs font-medium text-muted-foreground">
                Servings:
              </span>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4].map((n) => (
                  <button
                    key={n}
                    onClick={() => setServings(n)}
                    className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                      servings === n
                        ? 'bg-lavender text-card shadow-sm'
                        : 'bg-lavender-accent/60 text-lavender-deep hover:bg-lavender-accent'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            {/* Unit toggle */}
            <div className="flex rounded-lg border border-lavender-accent/40">
              {(['gms', 'cups'] as const).map((unit) => (
                <button
                  key={unit}
                  onClick={() => setUnitMode(unit)}
                  className={`px-2.5 py-1 text-xs font-medium transition-all ${
                    unitMode === unit
                      ? 'bg-lavender text-card'
                      : 'text-lavender-deep hover:bg-lavender-accent/30'
                  }`}
                >
                  {unit === 'gms' ? 'g' : 'cups'}
                </button>
              ))}
            </div>
          </div>

          {/* Ingredients list */}
          <div className="mb-5 rounded-2xl border border-border bg-card p-4">
            <ul className="flex flex-col gap-2">
              {ingredientsToDisplay.map((ing, i) => {
                const qty =
                  unitMode === 'gms'
                    ? `${ing.gms * servings}g`
                    : ing.cups

                return (
                  <li
                    key={i}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-foreground">{ing.name}</span>
                    <span className="shrink-0 rounded-full bg-lavender-accent/50 px-2.5 py-0.5 text-xs font-medium text-lavender-deep">
                      {qty}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Grocery buttons */}
          <div className="flex gap-2.5">
            <a
              href={blinkitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-lavender/40 bg-card py-2.5 text-xs font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/30"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Order on Blinkit
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </a>
            <a
              href={zeptoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-lavender/40 bg-card py-2.5 text-xs font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/30"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Order on Zepto
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </a>
          </div>
        </div>
      )}

      {/* Order Panel */}
      {expanded === 'order' && (
        <div className="border-t border-border/50 bg-lavender-light/50 px-5 py-5">
          <h4 className="mb-3 text-sm font-bold text-foreground">
            Find nearby
          </h4>
          <div className="flex gap-2.5">
            <a
              href={zomatoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-lavender/40 bg-card py-3 text-xs font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/30"
            >
              <MapPin className="h-3.5 w-3.5" />
              Zomato
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </a>
            <a
              href={swiggyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-lavender/40 bg-card py-3 text-xs font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/30"
            >
              <MapPin className="h-3.5 w-3.5" />
              Swiggy
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

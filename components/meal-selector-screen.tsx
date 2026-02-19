'use client'

import { ArrowLeft, Coffee, Sun, Moon, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import type { FormData } from '@/lib/meal-data'

interface MealSelectorScreenProps {
  formData: FormData
  onSelectMealTime: (mealTime: string) => void
  onBack: () => void
}

export function MealSelectorScreen({
  formData,
  onSelectMealTime,
  onBack,
}: MealSelectorScreenProps) {
  const mealOptions = [
    {
      id: 'breakfast',
      label: 'Breakfast',
      icon: Coffee,
      description: 'Start your day right',
    },
    {
      id: 'lunch',
      label: 'Lunch',
      icon: Sun,
      description: 'Midday meal',
    },
    {
      id: 'dinner',
      label: 'Dinner',
      icon: Moon,
      description: 'Evening meal',
    },
    {
      id: 'midnight',
      label: 'Midnight Snack',
      icon: Star,
      description: 'Late-night option',
    },
  ]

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

        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl text-balance">
            What do you want to eat now?
          </h1>
          <p className="text-sm text-muted-foreground">
            Choose a meal time and we'll show you 3 personalized options
          </p>
        </div>

        {/* Meal Options Grid */}
        <div className="grid gap-4 md:grid-cols-2">
          {mealOptions.map((option) => {
            const Icon = option.icon
            return (
              <button
                key={option.id}
                onClick={() => onSelectMealTime(option.id)}
                className="group rounded-3xl border border-lavender-accent/60 bg-card p-6 transition-all hover:border-lavender hover:shadow-lg md:p-8"
              >
                <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-lavender-accent/50 group-hover:bg-lavender-accent">
                  <Icon className="h-6 w-6 text-lavender-deep" />
                </div>
                <h3 className="mb-1 text-lg font-bold text-foreground">
                  {option.label}
                </h3>
                <p className="text-xs text-muted-foreground">
                  {option.description}
                </p>
              </button>
            )
          })}
        </div>
      </div>
    </main>
  )
}

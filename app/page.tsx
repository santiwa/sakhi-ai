'use client'

import { useState, useCallback } from 'react'
import { LandingScreen } from '@/components/landing-screen'
import { IntakeForm } from '@/components/intake-form'
import { MealSelectorScreen } from '@/components/meal-selector-screen'
import { MealPlanScreen } from '@/components/meal-plan-screen'
import type { FormData } from '@/lib/meal-data'

type Screen = 'landing' | 'personalization' | 'meal-selector' | 'meals'

export default function Home() {
  const [screen, setScreen] = useState<Screen>('landing')
  const [formData, setFormData] = useState<FormData | null>(null)
  const [selectedMealTime, setSelectedMealTime] = useState<string | null>(null)

  const handleStartPersonalization = useCallback(() => {
    setScreen('personalization')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleFormSubmit = useCallback((data: FormData) => {
    setFormData(data)
    setScreen('meal-selector')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleSelectMealTime = useCallback((mealTime: string) => {
    setSelectedMealTime(mealTime)
    setScreen('meals')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleBackToLanding = useCallback(() => {
    setScreen('landing')
    setFormData(null)
    setSelectedMealTime(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleBackToPersonalization = useCallback(() => {
    setScreen('personalization')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleBackToMealSelector = useCallback(() => {
    setScreen('meal-selector')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleSelectNewMealTime = useCallback(() => {
    setScreen('meal-selector')
    setSelectedMealTime(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  switch (screen) {
    case 'landing':
      return <LandingScreen onStart={handleStartPersonalization} />

    case 'personalization':
      return (
        <IntakeForm onSubmit={handleFormSubmit} onBack={handleBackToLanding} />
      )

    case 'meal-selector':
      return formData ? (
        <MealSelectorScreen
          formData={formData}
          onSelectMealTime={handleSelectMealTime}
          onBack={handleBackToPersonalization}
        />
      ) : null

    case 'meals':
      return formData && selectedMealTime ? (
        <MealPlanScreen
          formData={formData}
          mealTime={selectedMealTime}
          onBack={handleBackToMealSelector}
          onSelectNewMealTime={handleSelectNewMealTime}
        />
      ) : null
  }
}

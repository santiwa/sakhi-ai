"use client"

import { useState, useCallback } from "react"
import { LandingScreen } from "@/components/landing-screen"
import { IntakeForm } from "@/components/intake-form"
import { MealPlanScreen } from "@/components/meal-plan-screen"
import { generateMealPlan } from "@/lib/meal-data"
import type { FormData, DayPlan } from "@/lib/meal-data"

type Screen = "landing" | "intake" | "mealplan"

export default function Home() {
  const [screen, setScreen] = useState<Screen>("landing")
  const [formData, setFormData] = useState<FormData | null>(null)
  const [mealPlan, setMealPlan] = useState<DayPlan[]>([])

  const handleStartIntake = useCallback(() => {
    setScreen("intake")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleFormSubmit = useCallback((data: FormData) => {
    setFormData(data)
    const plan = generateMealPlan(data)
    setMealPlan(plan)
    setScreen("mealplan")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleBackToLanding = useCallback(() => {
    setScreen("landing")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleBackToForm = useCallback(() => {
    setScreen("intake")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleStartOver = useCallback(() => {
    setFormData(null)
    setMealPlan([])
    setScreen("landing")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  switch (screen) {
    case "landing":
      return <LandingScreen onStart={handleStartIntake} />
    case "intake":
      return <IntakeForm onSubmit={handleFormSubmit} onBack={handleBackToLanding} />
    case "mealplan":
      return formData ? (
        <MealPlanScreen
          formData={formData}
          initialPlan={mealPlan}
          onBack={handleBackToForm}
          onStartOver={handleStartOver}
        />
      ) : null
  }
}

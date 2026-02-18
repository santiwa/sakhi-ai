"use client"

import { useState, useCallback } from "react"
import { LandingScreen } from "@/components/landing-screen"
import { IntakeForm } from "@/components/intake-form"
import { MealPlanScreen } from "@/components/meal-plan-screen"
import type { FormData } from "@/lib/meal-data"

type Screen = "landing" | "intake" | "meals"

export default function Home() {
  const [screen, setScreen] = useState<Screen>("landing")
  const [formData, setFormData] = useState<FormData | null>(null)

  const handleStartIntake = useCallback(() => {
    setScreen("intake")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  const handleFormSubmit = useCallback((data: FormData) => {
    setFormData(data)
    setScreen("meals")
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
    setScreen("landing")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [])

  switch (screen) {
    case "landing":
      return <LandingScreen onStart={handleStartIntake} />
    case "intake":
      return (
        <IntakeForm onSubmit={handleFormSubmit} onBack={handleBackToLanding} />
      )
    case "meals":
      return formData ? (
        <MealPlanScreen
          formData={formData}
          onBack={handleBackToForm}
          onStartOver={handleStartOver}
        />
      ) : null
  }
}

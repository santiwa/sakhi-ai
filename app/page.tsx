"use client"

import { useState } from "react"
import { LandingScreen } from "@/components/landing-screen"
import { IntakeForm } from "@/components/intake-form"
import { MealTypeSelector } from "@/components/meal-type-selector"
import { RecipeDetail } from "@/components/recipe-detail"
import { ShoppingCart } from "@/components/shopping-cart"
import { DessertModal } from "@/components/dessert-modal"
import { saveUserProfile, loadUserProfile } from "@/lib/personalization"
import type { FormData, Recipe, CartItem } from "@/lib/meal-data"

type Screen =
  | "landing"
  | "intake-form"
  | "meal-type-selector"
  | "recipe-detail"
  | "shopping-cart"

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing")
  const [formData, setFormData] = useState<FormData | null>(null)
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null)
  const [selectedMealType, setSelectedMealType] = useState<string | null>(null)
  const [cartItems, setCartItems] = useState<CartItem[]>([])
  const [showDessertModal, setShowDessertModal] = useState(false)
  const [selectedDessert, setSelectedDessert] = useState<Recipe | null>(null)

  const handleStartFormData = () => {
    setCurrentScreen("intake-form")
  }

  const handleSubmitFormData = (data: FormData) => {
    setFormData(data)
    // Save user profile to localStorage
    saveUserProfile(data)
    setCurrentScreen("meal-type-selector")
  }

  const handleSelectMeal = (meal: Recipe, mealType: string) => {
    setSelectedRecipe(meal)
    setSelectedMealType(mealType)
    setShowDessertModal(true)
  }

  const handleAddDessert = (dessert: Recipe) => {
    setSelectedDessert(dessert)
    setShowDessertModal(false)
    setCurrentScreen("recipe-detail")
  }

  const handleSkipDessert = () => {
    setShowDessertModal(false)
    setCurrentScreen("recipe-detail")
  }

  const handleAddToCart = (items: CartItem[]) => {
    setCartItems([...cartItems, ...items])
  }

  const handleViewCart = () => {
    setCurrentScreen("shopping-cart")
  }

  const handleClearCart = () => {
    setCartItems([])
  }

  const handleBackFromLanding = () => {
    setCurrentScreen("landing")
  }

  return (
    <>
      {currentScreen === "landing" && (
        <LandingScreen onStart={handleStartFormData} />
      )}

      {currentScreen === "intake-form" && (
        <IntakeForm
          onSubmit={handleSubmitFormData}
          onBack={handleBackFromLanding}
        />
      )}

      {currentScreen === "meal-type-selector" && formData && (
        <MealTypeSelector
          formData={formData}
          onSelectMeal={handleSelectMeal}
          onBack={() => setCurrentScreen("intake-form")}
        />
      )}

      {showDessertModal && selectedRecipe && (
        <DessertModal
          onAddDessert={handleAddDessert}
          onSkip={handleSkipDessert}
        />
      )}

      {currentScreen === "recipe-detail" && selectedRecipe && (
        <RecipeDetail
          recipe={selectedRecipe}
          mealType={selectedMealType || "meal"}
          dessert={selectedDessert}
          formData={formData || undefined}
          onBack={() => setCurrentScreen("meal-type-selector")}
          onAddToCart={handleAddToCart}
        />
      )}

      {currentScreen === "shopping-cart" && (
        <ShoppingCart
          items={cartItems}
          onBack={() => setCurrentScreen("recipe-detail")}
          onClear={handleClearCart}
        />
      )}
    </>
  )
}

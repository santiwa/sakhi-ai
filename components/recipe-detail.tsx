"use client"

import { useState, useMemo, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronDown, ShoppingCart, Utensils, AlertCircle } from "lucide-react"
import { OnboardingHeader } from "@/components/onboarding-header"
import { toast } from "sonner"
import { getMealImage } from "@/lib/meal-data"
import { getPersonalizedServing, generateMealExplanation, loadUserProfile } from "@/lib/personalization"
import { useAnalytics } from "@/lib/use-analytics"
import { filterIngredientsByAllergies } from "@/lib/allergy-utils"
import type { Recipe, CartItem, FormData } from "@/lib/meal-data"

interface RecipeDetailProps {
  recipe: Recipe
  mealType: string
  dessert?: Recipe | null
  formData?: FormData
  onBack: () => void
  onAddToCart?: (items: CartItem[]) => void
}

export function RecipeDetail({
  recipe,
  mealType,
  dessert,
  formData: propFormData,
  onBack,
  onAddToCart,
}: RecipeDetailProps) {
  const [servings, setServings] = useState(1)
  const [cookAtHomeExpanded, setCookAtHomeExpanded] = useState(false)
  const [orderNearbyExpanded, setOrderNearbyExpanded] = useState(false)
  const [measurementUnit, setMeasurementUnit] = useState<"grams" | "cups">(
    "grams"
  )
  const { trackEvent } = useAnalytics()

  // Load user profile from prop or localStorage
  const userProfile = propFormData || loadUserProfile()
  const formData: FormData | null = userProfile

  const scaledIngredients = useMemo(() => {
    return recipe.ingredients.map((section) => ({
      ...section,
      ingredients: section.ingredients.map((ing) => ({
        ...ing,
        qty: ing.qty * servings,
      })),
    }))
  }, [recipe.ingredients, servings])

  // Filter ingredients by allergies
  const { filtered: filteredScaledIngredients, removed: removedIngredients } = useMemo(() => {
    const userAllergies = formData?.foodAllergies || []
    
    const filtered = scaledIngredients.map((section) => {
      const { filtered: filteredIngs, removed } = filterIngredientsByAllergies(
        section.ingredients,
        userAllergies
      )
      
      return {
        ...section,
        ingredients: filteredIngs,
        removed: removed,
      }
    })

    const allRemoved = filtered.flatMap((s) => s.removed)
    return { filtered, removed: allRemoved }
  }, [scaledIngredients, formData?.foodAllergies])

  const allIngredientsFlat = scaledIngredients.flatMap((section) =>
    section.ingredients.map((ing) => ({
      ...ing,
      section: section.section,
    }))
  )

  const handleIngredientOrderClick = (source: "blinkit" | "zepto") => {
    // Track ingredient order event
    trackEvent("order_clicked_ingredient", {
      meal_name: recipe?.name || null,
      ingredient: null, // Bulk ingredients, not specific
      source,
      user_age: formData?.age || null,
      user_lifestage: formData?.biologicalStage || null,
      health_goal: formData?.nutritionGoals?.[0] || null,
    })
  }

  const handleMealOrderClick = (source: "swiggy" | "zomato") => {
    // Track meal order event
    trackEvent("order_clicked_meal", {
      meal_name: recipe?.name || null,
      source,
      user_age: formData?.age || null,
      user_lifestage: formData?.biologicalStage || null,
      health_goal: formData?.nutritionGoals?.[0] || null,
    })
  }

  const handleAddToCart = () => {
    // Track order_clicked BEFORE cart operation
    trackEvent("order_clicked", {
      meal_name: recipe?.name || null,
      meal_time: mealType || null,
    })

    const cartItems: CartItem[] = allIngredientsFlat.map((ing) => ({
      ingredient: ing.name,
      quantity: ing.qty,
      unit: ing.unit,
      servings,
      section: ing.section,
    }))

    if (onAddToCart) {
      onAddToCart(cartItems)
    }

    toast.success(`Added ${servings} serving(s) to cart`)
  }

  const blinkitQuery = encodeURIComponent(
    recipe.ingredients
      .flatMap((s) => s.ingredients)
      .map((i) => i.name)
      .join(", ")
  )

  const zeptoQuery = blinkitQuery
  const zomatoQuery = encodeURIComponent(recipe.name)
  const swiggyQuery = zomatoQuery

  return (
    <main className="min-h-screen bg-lavender-light px-4 py-8 md:py-12">
      <div className="mx-auto max-w-2xl">
        {/* Onboarding Header */}
        <OnboardingHeader
          stepNumber={3}
          totalSteps={3}
          stepTitle="STEP 3 OF 3 — YOUR SAKHI MEALS"
          onBack={onBack}
        />

        {/* Hero Image */}
        <div className="relative mb-6 h-64 w-full overflow-hidden rounded-2xl">
          <Image
            src={getMealImage(recipe)}
            alt={recipe.name}
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Card */}
        <div className="rounded-3xl bg-card p-6 shadow-sm md:p-10">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            {recipe.name}
          </h1>
          <p className="text-sm text-muted-foreground mb-4">{recipe.note}</p>

          {/* Quick Info */}
          <div className="flex flex-wrap gap-4 mb-6">
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-foreground">
                {recipe.prepTime}
              </span>
              <span className="text-muted-foreground">min prep</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <span className="font-semibold text-foreground">
                {recipe.cookTime}
              </span>
              <span className="text-muted-foreground">min cook</span>
            </div>
          </div>

          {/* Personalized Serving (if formData available) */}
          {formData && (
            <div className="mb-6 p-4 bg-lavender-accent/15 rounded-xl border border-lavender/20">
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">Recommended serving for you:</span> {getPersonalizedServing(recipe, formData)}
              </p>
            </div>
          )}

          {/* Why This Meal Suits You */}
          {formData && (
            <div className="mb-6 p-4 bg-pink-50/30 rounded-xl border border-pink-200/30">
              <p className="text-xs font-semibold text-pink-900/60 uppercase tracking-wide mb-2">Why this meal suits you</p>
              <p className="text-sm text-foreground">
                {generateMealExplanation(recipe, formData)}
              </p>
            </div>
          )}

          {/* Benefits */}
          <div className="flex flex-wrap gap-2">
            {recipe.benefits.map((benefit) => (
              <span
                key={benefit}
                className="inline-block rounded-full bg-lavender-accent/40 px-3 py-1 text-xs font-medium text-lavender-deep"
              >
                {benefit}
              </span>
            ))}
          </div>
        </div>

        {/* Cook at Home Section */}
        <div className="mb-4 rounded-2xl border border-lavender/30 bg-card overflow-hidden">
          <button
            onClick={() => setCookAtHomeExpanded(!cookAtHomeExpanded)}
            className="flex w-full items-center justify-between p-6 hover:bg-lavender-accent/20 transition-colors"
          >
            <div className="flex items-center gap-3">
              <Utensils className="h-5 w-5 text-lavender" />
              <h3 className="font-bold text-foreground">Cook at home</h3>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-muted-foreground transition-transform ${
                cookAtHomeExpanded ? "rotate-180" : ""
              }`}
            />
          </button>

          {cookAtHomeExpanded && (
            <div className="border-t border-lavender/20 px-6 py-6">
              {/* Servings & Unit Selector */}
              <div className="mb-6 flex flex-wrap gap-4">
                <div>
                  <label className="text-sm font-semibold text-foreground">
                    Servings
                  </label>
                  <div className="mt-2 flex gap-2">
                    {[1, 2, 3, 4].map((s) => (
                      <button
                        key={s}
                        onClick={() => setServings(s)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-all ${
                          servings === s
                            ? "bg-lavender text-card"
                            : "border border-lavender/30 text-foreground hover:border-lavender"
                        }`}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-semibold text-foreground">
                    Measurements
                  </label>
                  <div className="mt-2 flex gap-2">
                    {["grams", "cups"].map((unit) => (
                      <button
                        key={unit}
                        onClick={() => setMeasurementUnit(unit as any)}
                        className={`rounded-lg px-4 py-2 text-sm font-medium transition-all capitalize ${
                          measurementUnit === unit
                            ? "bg-lavender text-card"
                            : "border border-lavender/30 text-foreground hover:border-lavender"
                        }`}
                      >
                        {unit}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Allergy Warning */}
              {removedIngredients.length > 0 && (
                <div className="mb-6 flex gap-3 rounded-lg bg-red-50 p-4 border border-red-200">
                  <AlertCircle className="h-5 w-5 shrink-0 text-red-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-red-800 font-medium">
                      ⚠️ Allergenic ingredients removed
                    </p>
                    <ul className="mt-2 space-y-1">
                      {removedIngredients.map((removed, idx) => (
                        <li key={idx} className="text-xs text-red-700">
                          • {removed.name} removed (allergic to {removed.allergy.toLowerCase()})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {/* Ingredients by Section */}
              <div className="space-y-6">
                {filteredScaledIngredients.map((section, sIdx) => (
                  <div key={sIdx}>
                    <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                      {section.section}
                    </h4>
                    <ul className="space-y-2">
                      {section.ingredients.map((ing, iIdx) => (
                        <li
                          key={iIdx}
                          className="flex justify-between text-sm text-foreground"
                        >
                          <span>{ing.name}</span>
                          <span className="font-semibold text-lavender">
                            {ing.qty} {ing.unit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Cooking Steps */}
              <div className="mt-8">
                <h4 className="mb-4 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                  Steps
                </h4>
                <ol className="space-y-3">
                  {recipe.steps.map((step, idx) => (
                    <li key={idx} className="flex gap-3 text-sm text-foreground">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-lavender-accent text-xs font-bold text-lavender-deep">
                        {idx + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* Tips */}
              {recipe.tips.length > 0 && (
                <div className="mt-8">
                  <h4 className="mb-3 text-sm font-bold uppercase tracking-wider text-lavender-dark">
                    Chef's Tips
                  </h4>
                  <ul className="space-y-2">
                    {recipe.tips.map((tip, idx) => (
                      <li
                        key={idx}
                        className="text-xs leading-relaxed text-muted-foreground italic"
                      >
                        • {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Shopping Links */}
              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`https://blinkit.com/s?q=${blinkitQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleIngredientOrderClick("blinkit")}
                  className="flex-1 rounded-lg border border-lavender/30 bg-lavender-accent/30 px-4 py-3 text-center text-sm font-medium text-lavender-deep hover:border-lavender transition-all"
                >
                  Buy on Blinkit
                </a>
                <a
                  href={`https://www.zeptonow.com/search?q=${zeptoQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleIngredientOrderClick("zepto")}
                  className="flex-1 rounded-lg border border-lavender/30 bg-lavender-accent/30 px-4 py-3 text-center text-sm font-medium text-lavender-deep hover:border-lavender transition-all"
                >
                  Buy on Zepto
                </a>
              </div>
            </div>
          )}
        </div>

        {/* Order Nearby Section */}
        <div className="rounded-2xl border border-lavender/30 bg-card overflow-hidden">
          <button
            onClick={() => setOrderNearbyExpanded(!orderNearbyExpanded)}
            className="flex w-full items-center justify-between p-6 hover:bg-lavender-accent/20 transition-colors"
          >
            <div className="flex items-center gap-3">
              <ShoppingCart className="h-5 w-5 text-lavender" />
              <h3 className="font-bold text-foreground">Order nearby</h3>
            </div>
            <ChevronDown
              className={`h-5 w-5 text-muted-foreground transition-transform ${
                orderNearbyExpanded ? "rotate-180" : ""
              }`}
            />
          </button>

          {orderNearbyExpanded && (
            <div className="border-t border-lavender/20 px-6 py-6">
              <p className="mb-4 text-sm text-muted-foreground">
                Find {recipe.name} on your favourite food delivery platform
              </p>
              <div className="flex flex-col gap-3">
                <a
                  href={`https://www.zomato.com/search?query=${zomatoQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleMealOrderClick("zomato")}
                  className="flex-1 rounded-lg border border-orange-200 bg-orange-50 px-4 py-3 text-center text-sm font-medium text-orange-700 hover:bg-orange-100 transition-all"
                >
                  Search on Zomato
                </a>
                <a
                  href={`https://www.swiggy.com/search?query=${swiggyQuery}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleMealOrderClick("swiggy")}
                  className="flex-1 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-center text-sm font-medium text-red-700 hover:bg-red-100 transition-all"
                >
                  Search on Swiggy
                </a>
              </div>
            </div>
            )}
          </div>
        </div>

        {/* Dessert Section */}
        {dessert && (
          <div className="rounded-2xl border border-lavender/30 bg-lavender-accent/20 p-6">
            <h3 className="mb-4 flex items-center gap-2 font-bold text-foreground">
              <span className="text-lg">🍯</span>
              Paired dessert
            </h3>
            <div className="flex items-start gap-4">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-lg">
                <Image
                  src={getMealImage(dessert)}
                  alt={dessert.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-foreground">{dessert.name}</h4>
                <p className="mt-0.5 text-xs text-muted-foreground">{dessert.note}</p>
                <div className="mt-2 flex gap-1 flex-wrap">
                  {dessert.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="inline-block rounded-full bg-lavender-accent px-2 py-0.5 text-[10px] font-medium text-lavender-deep">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Waitlist CTA Section */}
        <div className="mt-10 p-6 bg-gradient-to-br from-pink-50 to-lavender-accent/20 rounded-2xl border border-pink-100">
          <h2 className="text-lg font-bold text-foreground mb-2">
            🌸 Continue Your Nutrition Journey with Sakhi
          </h2>
          <p className="text-sm text-muted-foreground mb-4">
            Get personalized weekly plans, cycle-sync meals, and condition-specific nutrition guidance.
          </p>
          
          {/* Benefits */}
          <ul className="space-y-2 mb-5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-pink-400 mt-0.5">•</span>
              <span>Weekly adaptive meal plans</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-400 mt-0.5">•</span>
              <span>Hormone & condition-specific nutrition</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-400 mt-0.5">•</span>
              <span>Indian diet personalization</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-400 mt-0.5">•</span>
              <span>Smart grocery & meal ordering</span>
            </li>
          </ul>

          {/* CTA Button */}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdME2B4muX2oLyVQv3FzaCuge1InpoGypOT6Eveal4rED94TQ/viewform?usp=publish-editor"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => {
              trackEvent("waitlist_joined", {})
            }}
            className="block w-full py-3 px-4 bg-pink-400 hover:bg-pink-500 text-white font-semibold rounded-xl text-center transition-colors mb-2"
          >
            Join Sakhi Early Access
          </a>

          {/* Trust Microcopy */}
          <p className="text-xs text-center text-muted-foreground">
            Early users receive priority access to advanced Sakhi features.
          </p>
        </div>

        {/* Thank-you Note */}
        <div className="mt-10 pt-8 border-t border-lavender/20 text-center">
          <p className="text-sm text-muted-foreground leading-relaxed">
            Thank you for trusting Sakhi with your nutrition<br />
            Enjoy your nourishing meal — we look forward to seeing you again soon.
          </p>
        </div>
    </main>
  )
}

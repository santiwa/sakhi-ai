"use client"

import { useState, useCallback } from "react"
import { toast } from "sonner"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  RefreshCw,
  UtensilsCrossed,
  ChefHat,
  MapPin,
  User,
  Ruler,
  Weight,
  Heart,
  Target,
  Info,
  Download,
  Share2,
  Users,
  ShoppingCart,
  ExternalLink,
  ChevronDown,
} from "lucide-react"
import type { FormData, MealSuggestion } from "@/lib/meal-data"
import { generateMealSuggestions } from "@/lib/meal-data"

interface MealPlanScreenProps {
  formData: FormData
  onBack: () => void
  onStartOver: () => void
}

export function MealPlanScreen({
  formData,
  onBack,
  onStartOver,
}: MealPlanScreenProps) {
  const [suggestions, setSuggestions] = useState<MealSuggestion[]>(() =>
    generateMealSuggestions(formData, 5)
  )

  const handleRefresh = useCallback(() => {
    const newSuggestions = generateMealSuggestions(formData, 5)
    setSuggestions(newSuggestions)
    toast.success("Fresh meal options ready")
    window.scrollTo({ top: 0, behavior: "smooth" })
  }, [formData])

  return (
    <main className="min-h-screen bg-lavender-light px-4 py-8">
      <div className="mx-auto max-w-3xl">
        {/* Back button */}
        <button
          onClick={onBack}
          className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to form
        </button>

        {/* Title */}
        <div className="mb-8 text-center">
          <h1 className="mb-2 text-2xl font-bold text-foreground md:text-3xl text-balance">
            Your nourishing meal options
          </h1>
          <p className="text-sm text-muted-foreground">
            Choose how you{"'"}d like to enjoy your meal today
          </p>
          <p className="mt-2 text-xs text-muted-foreground/70 leading-relaxed max-w-lg mx-auto">
            Your options are tailored to your profile, life stage, and goals using general nutrition guidance for Indian women.
          </p>
        </div>

        {/* Profile Summary */}
        <div className="mb-6 rounded-3xl border border-lavender-accent/60 bg-card p-5 shadow-sm md:p-6">
          <h3 className="mb-4 text-xs font-bold uppercase tracking-wider text-lavender-dark">
            Your Profile
          </h3>
          <div className="flex flex-wrap gap-2.5">
            <ProfileBadge icon={User} label={`Age: ${formData.age}`} />
            <ProfileBadge icon={Ruler} label={`${formData.height} cm`} />
            <ProfileBadge icon={Weight} label={`${formData.weight} kg`} />
            <ProfileBadge icon={Heart} label={formData.biologicalStage} />
            {formData.nutritionGoals.map((goal) => (
              <ProfileBadge key={goal} icon={Target} label={goal} />
            ))}
          </div>
        </div>

        {/* Personalization Explanation */}
        <PersonalizationCard formData={formData} />

        {/* Meal Suggestion Cards */}
        <div className="flex flex-col gap-5">
          {suggestions.map((meal) => (
            <SuggestionCard key={meal.id} meal={meal} />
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
            Show me different options
          </Button>

          <div className="flex w-full max-w-md gap-3">
            <Button
              variant="outline"
              size="lg"
              data-print-hide
              onClick={() => {
                toast.success("Ready to save as PDF")
                setTimeout(() => window.print(), 300)
              }}
              className="flex-1 rounded-2xl border-lavender/40 bg-transparent py-6 text-sm font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/40"
            >
              <Download className="mr-2 h-4 w-4" />
              Download PDF
            </Button>
            <Button
              variant="outline"
              size="lg"
              data-print-hide
              onClick={async () => {
                const url = window.location.href
                try {
                  if (navigator.share) {
                    await navigator.share({
                      title: "My NourishYou Sakhi Meals",
                      text: "Check out my personalized meal suggestions from NourishYou Sakhi!",
                      url,
                    })
                    toast.success("Shared successfully")
                  } else {
                    await navigator.clipboard.writeText(url)
                    toast.success("Link copied — you can paste and share")
                  }
                } catch {
                  await navigator.clipboard.writeText(url)
                  toast.success("Link copied — you can paste and share")
                }
              }}
              className="flex-1 rounded-2xl border-lavender/40 bg-transparent py-6 text-sm font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/40"
            >
              <Share2 className="mr-2 h-4 w-4" />
              Share Link
            </Button>
          </div>

          <button
            onClick={onStartOver}
            className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Start over with new profile
          </button>
        </div>
      </div>
    </main>
  )
}

/* ------------------------------------------------------------------ */
/*  Suggestion Card                                                    */
/* ------------------------------------------------------------------ */

type ExpandedPanel = "cook" | "order" | null

function SuggestionCard({ meal }: { meal: MealSuggestion }) {
  const [expanded, setExpanded] = useState<ExpandedPanel>(null)
  const [persons, setPersons] = useState(2)

  const toggle = (panel: ExpandedPanel) => {
    setExpanded((prev) => (prev === panel ? null : panel))
  }

  const blinkitUrl = `https://blinkit.com/s/?q=${encodeURIComponent(meal.name)}`
  const zeptoUrl = `https://www.zeptoapp.com/search?query=${encodeURIComponent(meal.name)}`
  const zomatoUrl = `https://www.zomato.com/search?q=${encodeURIComponent(meal.name)}`
  const swiggyUrl = `https://www.swiggy.com/search?query=${encodeURIComponent(meal.name)}`

  return (
    <div
      className="overflow-hidden rounded-3xl border border-lavender-accent/60 bg-card shadow-sm transition-all"
      data-print-card
    >
      {/* Main card content */}
      <div className="flex items-start gap-3.5 p-5">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl">
          <Image
            src="/images/meal-placeholder.jpg"
            alt={meal.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="min-w-0 flex-1">
          <div className="mb-1 flex items-center gap-1.5">
            <UtensilsCrossed className="h-3.5 w-3.5 text-lavender" />
            <span className="text-xs font-semibold uppercase tracking-wider text-lavender-dark">
              Meal option
            </span>
          </div>
          <p className="text-sm font-bold text-foreground leading-snug md:text-base">
            {meal.name}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
            {meal.note}
          </p>
          <p className="mt-1 text-[11px] italic leading-relaxed text-muted-foreground/60">
            Quick tip: {meal.tip}
          </p>
        </div>
      </div>

      {/* Action buttons */}
      <div className="flex gap-2.5 border-t border-border/50 px-5 py-3">
        <button
          onClick={() => toggle("cook")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
            expanded === "cook"
              ? "bg-lavender text-card shadow-sm"
              : "bg-lavender-accent/50 text-lavender-deep hover:bg-lavender-accent"
          }`}
        >
          <ChefHat className="h-3.5 w-3.5" />
          Cook at home
          <ChevronDown
            className={`h-3 w-3 transition-transform ${expanded === "cook" ? "rotate-180" : ""}`}
          />
        </button>
        <button
          onClick={() => toggle("order")}
          className={`flex flex-1 items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs font-semibold transition-all ${
            expanded === "order"
              ? "bg-lavender text-card shadow-sm"
              : "bg-lavender-accent/50 text-lavender-deep hover:bg-lavender-accent"
          }`}
        >
          <MapPin className="h-3.5 w-3.5" />
          Order nearby
          <ChevronDown
            className={`h-3 w-3 transition-transform ${expanded === "order" ? "rotate-180" : ""}`}
          />
        </button>
      </div>

      {/* Cook Panel */}
      {expanded === "cook" && (
        <div className="border-t border-border/50 bg-lavender-light/50 px-5 py-5">
          <h4 className="mb-3 text-sm font-bold text-foreground">
            Ingredients for cooking
          </h4>

          {/* Persons selector */}
          <div className="mb-4 flex items-center gap-2">
            <Users className="h-4 w-4 text-lavender-dark" />
            <span className="text-xs font-medium text-muted-foreground">
              Servings:
            </span>
            <div className="flex gap-1.5">
              {[1, 2, 3, 4].map((n) => (
                <button
                  key={n}
                  onClick={() => setPersons(n)}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                    persons === n
                      ? "bg-lavender text-card shadow-sm"
                      : "bg-lavender-accent/60 text-lavender-deep hover:bg-lavender-accent"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>

          {/* Ingredients list */}
          <div className="mb-5 rounded-2xl border border-border bg-card p-4">
            <ul className="flex flex-col gap-2">
              {meal.ingredients.map((ing, i) => {
                const qty = ing.scalable && ing.baseQty
                  ? `${Number(ing.baseQty) * persons}${ing.unit}`
                  : ing.baseQty
                    ? `${ing.baseQty} ${ing.unit}`
                    : ing.unit

                return (
                  <li key={i} className="flex items-center justify-between text-sm">
                    <span className="text-foreground">{ing.name}</span>
                    <span className="shrink-0 rounded-full bg-lavender-accent/50 px-2.5 py-0.5 text-xs font-medium text-lavender-deep">
                      {qty}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          {/* Buy buttons */}
          <div className="flex gap-2.5">
            <a
              href={blinkitUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-lavender/40 bg-card py-2.5 text-xs font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/30"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Buy on Blinkit
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </a>
            <a
              href={zeptoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-lavender/40 bg-card py-2.5 text-xs font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/30"
            >
              <ShoppingCart className="h-3.5 w-3.5" />
              Buy on Zepto
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </a>
          </div>
        </div>
      )}

      {/* Order Panel */}
      {expanded === "order" && (
        <div className="border-t border-border/50 bg-lavender-light/50 px-5 py-5">
          <h4 className="mb-3 text-sm font-bold text-foreground">
            Find this meal nearby
          </h4>
          <div className="flex gap-2.5">
            <a
              href={zomatoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-lavender/40 bg-card py-3 text-xs font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/30"
            >
              <MapPin className="h-3.5 w-3.5" />
              Search on Zomato
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </a>
            <a
              href={swiggyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-lavender/40 bg-card py-3 text-xs font-semibold text-lavender-deep transition-all hover:border-lavender hover:bg-lavender-accent/30"
            >
              <MapPin className="h-3.5 w-3.5" />
              Search on Swiggy
              <ExternalLink className="h-3 w-3 text-muted-foreground" />
            </a>
          </div>
        </div>
      )}
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Personalization Card                                               */
/* ------------------------------------------------------------------ */

function PersonalizationCard({ formData }: { formData: FormData }) {
  const goals =
    formData.nutritionGoals.length > 0
      ? formData.nutritionGoals.map((g) => g.toLowerCase()).join(", ")
      : "your wellness goals"

  const lifeStage = formData.biologicalStage || "your current life stage"

  return (
    <div className="mb-6 flex items-start gap-3 rounded-2xl border border-lavender-accent bg-lavender-accent/40 px-5 py-4">
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lavender/20">
        <Info className="h-3.5 w-3.5 text-lavender-deep" />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="text-sm font-bold text-foreground">
          Why these options work for you
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          These meal options are gently tailored for your {lifeStage} and goals
          of {goals}, supporting balanced nourishment in your daily routine.
        </p>
      </div>
    </div>
  )
}

/* ------------------------------------------------------------------ */
/*  Profile Badge                                                      */
/* ------------------------------------------------------------------ */

function ProfileBadge({
  icon: Icon,
  label,
}: {
  icon: typeof User
  label: string
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-lavender-accent/60 px-3 py-1.5 text-xs font-medium text-lavender-deep">
      <Icon className="h-3 w-3 text-lavender" />
      {label}
    </span>
  )
}

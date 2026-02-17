"use client"

import { useState, useCallback } from "react"
import { toast } from "sonner"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import {
  ArrowLeft,
  RefreshCw,
  UtensilsCrossed,
  Coffee,
  Apple,
  Cookie,
  Moon,
  Sparkles,
  User,
  Ruler,
  Weight,
  Heart,
  Target,
  Info,
  Download,
  Share2,
} from "lucide-react"
import type { DayPlan, FormData } from "@/lib/meal-data"
import { generateMealPlan } from "@/lib/meal-data"

interface MealPlanScreenProps {
  formData: FormData
  initialPlan: DayPlan[]
  onBack: () => void
  onStartOver: () => void
}

const MEAL_ICONS: Record<string, typeof Coffee> = {
  breakfast: Coffee,
  midMorningSnack: Apple,
  lunch: UtensilsCrossed,
  eveningSnack: Cookie,
  dinner: Moon,
}

const MEAL_LABELS: Record<string, string> = {
  breakfast: "Breakfast",
  midMorningSnack: "Mid-morning Snack",
  lunch: "Lunch",
  eveningSnack: "Evening Snack",
  dinner: "Dinner",
}

const QUICK_TIPS = [
  "Prep the night before for busy mornings",
  "Soak ingredients to improve digestion",
  "Use seasonal vegetables for freshness",
  "Keep spices mild if digestion is sensitive",
  "Batch cook staples for the week",
  "Add a squeeze of lemon for vitamin C absorption",
  "Let curd set overnight for better probiotics",
  "Toast nuts lightly to enhance flavour",
  "Use rock salt for mineral-rich seasoning",
  "Rest dough 15 minutes for softer rotis",
]

function getQuickTip(mealName: string, mealKey: string): string {
  let hash = 0
  const str = mealName + mealKey
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i)
    hash |= 0
  }
  return QUICK_TIPS[Math.abs(hash) % QUICK_TIPS.length]
}

function MealCard({
  mealKey,
  meal,
}: {
  mealKey: string
  meal: { name: string; note: string }
}) {
  const Icon = MEAL_ICONS[mealKey] || UtensilsCrossed
  const label = MEAL_LABELS[mealKey] || mealKey
  const tip = getQuickTip(meal.name, mealKey)

  return (
    <div className="flex items-start gap-3 rounded-2xl border border-border bg-card p-4 shadow-sm transition-all hover:shadow-md" data-print-card>
      <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl">
        <Image
          src="/images/meal-placeholder.jpg"
          alt={meal.name}
          fill
          className="object-cover"
        />
      </div>
      <div className="flex-1 min-w-0">
        <div className="mb-1 flex items-center gap-1.5">
          <Icon className="h-3.5 w-3.5 text-lavender" />
          <span className="text-xs font-semibold uppercase tracking-wider text-lavender-dark">
            {label}
          </span>
        </div>
        <p className="text-sm font-bold text-foreground leading-snug">
          {meal.name}
        </p>
        <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
          {meal.note}
        </p>
        <p className="mt-1 text-[11px] italic leading-relaxed text-muted-foreground/60">
          Quick tip: {tip}
        </p>
      </div>
    </div>
  )
}

function DayCard({ dayPlan }: { dayPlan: DayPlan }) {
  const meals = dayPlan.meals
  const mealEntries = Object.entries(meals) as [
    string,
    { name: string; note: string },
  ][]

  return (
    <div className="rounded-3xl border border-lavender-accent/60 bg-card p-5 shadow-sm md:p-7" data-print-card>
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-bold text-foreground md:text-xl">
            Day {dayPlan.day}
          </h3>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-lavender-dark">
            <Sparkles className="h-3.5 w-3.5 text-lavender" />
            Daily focus: {dayPlan.focus}
          </p>
        </div>
        <span className="flex h-10 w-10 items-center justify-center rounded-full bg-lavender-accent text-sm font-bold text-lavender-deep">
          {dayPlan.day}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {mealEntries.map(([key, meal]) => (
          <MealCard key={key} mealKey={key} meal={meal} />
        ))}
      </div>
    </div>
  )
}

export function MealPlanScreen({
  formData,
  initialPlan,
  onBack,
  onStartOver,
}: MealPlanScreenProps) {
  const [plan, setPlan] = useState<DayPlan[]>(initialPlan)
  const [regenCount, setRegenCount] = useState(0)
  const maxRegens = 3

  const handleRegenerate = useCallback(() => {
    if (regenCount >= maxRegens) return
    const newPlan = generateMealPlan(formData)
    setPlan(newPlan)
    setRegenCount((prev) => prev + 1)
  }, [formData, regenCount])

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
            Your personalized nutrition plan
          </h1>
          <p className="text-sm text-muted-foreground">
            Tailored meals based on your profile and goals
          </p>
          <p className="mt-2 text-xs text-muted-foreground/70 leading-relaxed max-w-lg mx-auto">
            Your plan is tailored to your profile, life stage, and goals using general nutrition guidance for Indian women.
          </p>
        </div>

        {/* Profile Summary */}
        <div className="mb-8 rounded-3xl border border-lavender-accent/60 bg-card p-5 shadow-sm md:p-6">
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

        {/* Day Cards */}
        <div className="flex flex-col gap-6">
          {plan.map((dayPlan) => (
            <DayCard key={`day-${dayPlan.day}-${regenCount}`} dayPlan={dayPlan} />
          ))}
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-col items-center gap-4">
          <Button
            onClick={handleRegenerate}
            disabled={regenCount >= maxRegens}
            size="lg"
            className="w-full max-w-md rounded-2xl bg-lavender py-6 text-base font-semibold text-card shadow-lg transition-all hover:bg-lavender-dark hover:shadow-xl disabled:opacity-50"
          >
            <RefreshCw
              className={`mr-2 h-4 w-4 ${
                regenCount >= maxRegens ? "" : "animate-none"
              }`}
            />
            {regenCount >= maxRegens
              ? "Daily regeneration limit reached"
              : `Regenerate plan (${maxRegens - regenCount} left)`}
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
                      title: "My NourishYou Sakhi Meal Plan",
                      text: "Check out my personalized nutrition plan from NourishYou Sakhi!",
                      url,
                    })
                    toast.success("Plan shared successfully")
                  } else {
                    await navigator.clipboard.writeText(url)
                    toast.success("Plan link copied — you can paste and share")
                  }
                } catch {
                  await navigator.clipboard.writeText(url)
                  toast.success("Plan link copied — you can paste and share")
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

function PersonalizationCard({ formData }: { formData: FormData }) {
  const goals = formData.nutritionGoals.length > 0
    ? formData.nutritionGoals.map((g) => g.toLowerCase()).join(", ")
    : "your wellness goals"

  const lifeStage = formData.biologicalStage || "your current life stage"

  const conditions = formData.healthConditions.filter(
    (c) => c !== "None" && c !== ""
  )
  const hasConditions = conditions.length > 0

  return (
    <div className="mb-8 flex items-start gap-3 rounded-2xl border border-lavender-accent bg-lavender-accent/40 px-5 py-4">
      <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-lavender/20">
        <Info className="h-3.5 w-3.5 text-lavender-deep" />
      </div>
      <div className="min-w-0 flex-1">
        <h4 className="text-sm font-bold text-foreground">
          Why this plan works for you
        </h4>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          This plan is gently tailored for your {lifeStage}, supporting your
          goals of {goals}. Meals are chosen to suit your{" "}
          {formData.dietPreference?.toLowerCase() || "dietary"} preferences
          {hasConditions ? (
            <>
              {" "}
              while being mindful of {conditions.join(", ").toLowerCase()}
            </>
          ) : null}
          . The focus is on nourishing balance, steady energy, and comfort in
          everyday eating.
        </p>
      </div>
    </div>
  )
}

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

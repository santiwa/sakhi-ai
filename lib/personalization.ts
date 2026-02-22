import type { FormData, Recipe } from "@/lib/meal-data"

// Meal component structure for serving size calculation
export interface MealComponents {
  carb?: string // "roti" | "rice" | "millet"
  protein?: string // "egg" | "chicken" | "fish" | "dal"
}

export interface BasePortion {
  roti?: number
  riceCup?: number
  millet?: number
  eggs?: number
  chickenG?: number
  fishG?: number
  dalCup?: number
}

// Default portion mappings by meal name
const MEAL_COMPONENTS: Record<string, MealComponents> = {
  "Idli with Sambar": { carb: "rice", protein: "dal" },
  "Masala Dosa": { carb: "rice", protein: "dal" },
  "Vegetable Poha": { carb: "rice" },
  "Roti with Vegetable Sabzi": { carb: "roti", protein: "dal" },
  "Dal with Steamed Rice": { carb: "rice", protein: "dal" },
  "Vegetable Pulao": { carb: "rice" },
  "Moong Dal Khichdi": { carb: "rice", protein: "dal" },
  "Moong Dal Chilla": { carb: "rice", protein: "dal" },
  "Vegetable Paratha": { carb: "roti" },
  "Masala Omelette with 1 Roti": { carb: "roti", protein: "egg" },
  "Egg Curry with Dosa": { carb: "rice", protein: "egg" },
  "Chicken Tikka with Roti": { carb: "roti", protein: "chicken" },
  "Fish Biryani": { carb: "rice", protein: "fish" },
  "Egg Bhurji with Roti": { carb: "roti", protein: "egg" },
  "Chicken Vegetable Daliya": { carb: "millet", protein: "chicken" },
  "Grilled Fish with Red Rice": { carb: "rice", protein: "fish" },
  "Chicken Millet Khichdi": { carb: "millet", protein: "chicken" },
  "Egg Curry with 1 Roti": { carb: "roti", protein: "egg" },
  "Chicken Soup": { protein: "chicken" },
  "Fish Curry with Red Rice": { carb: "rice", protein: "fish" },
  "Chicken Biryani": { carb: "rice", protein: "chicken" },
  "Chicken Fried Rice": { carb: "rice", protein: "chicken" },
  "Egg Fried Rice": { carb: "rice", protein: "egg" },
}

// Default base portions by component
const DEFAULT_BASE_PORTIONS: Record<string, BasePortion> = {
  "Idli with Sambar": { riceCup: 1, dalCup: 0.5 },
  "Masala Dosa": { riceCup: 1, dalCup: 0.5 },
  "Vegetable Poha": { riceCup: 1 },
  "Roti with Vegetable Sabzi": { roti: 2, dalCup: 0.75 },
  "Dal with Steamed Rice": { riceCup: 1, dalCup: 1 },
  "Vegetable Pulao": { riceCup: 1.5 },
  "Moong Dal Khichdi": { riceCup: 1, dalCup: 0.5 },
  "Moong Dal Chilla": { riceCup: 1, dalCup: 0.5 },
  "Vegetable Paratha": { roti: 2 },
  "Masala Omelette with 1 Roti": { roti: 1, eggs: 2 },
  "Egg Curry with Dosa": { riceCup: 1, eggs: 2 },
  "Chicken Tikka with Roti": { roti: 1, chickenG: 150 },
  "Fish Biryani": { riceCup: 1.5, fishG: 150 },
  "Egg Bhurji with Roti": { roti: 1, eggs: 3 },
  "Chicken Vegetable Daliya": { millet: 1, chickenG: 150 },
  "Grilled Fish with Red Rice": { riceCup: 1.5, fishG: 180 },
  "Chicken Millet Khichdi": { millet: 1, chickenG: 150 },
  "Egg Curry with 1 Roti": { roti: 1, eggs: 2 },
  "Chicken Soup": { chickenG: 120 },
  "Fish Curry with Red Rice": { riceCup: 1.5, fishG: 180 },
  "Chicken Biryani": { riceCup: 1.5, chickenG: 150 },
  "Chicken Fried Rice": { riceCup: 1.5, chickenG: 150 },
  "Egg Fried Rice": { riceCup: 1.5, eggs: 2 },
}

// Calculate BMI and determine tier
function getBMITier(height: number, weight: number): "gain" | "maintain" | "control" {
  if (!height || !weight) return "maintain"
  const heightInMeters = height / 100
  const bmi = weight / (heightInMeters * heightInMeters)

  if (bmi < 18.5) return "gain"
  if (bmi >= 25) return "control"
  return "maintain"
}

// Get multipliers based on BMI tier and conditions
function getMultipliers(
  bmiTier: "gain" | "maintain" | "control",
  conditions: string[]
): { carb: number; protein: number } {
  let carb = 1
  let protein = 1

  // Base multipliers by BMI tier
  if (bmiTier === "gain") {
    carb = 1.25
    protein = 1.2
  } else if (bmiTier === "control") {
    carb = 0.75
    protein = 1.1
  }

  // Adjust for PCOS and Diabetes
  if (conditions.includes("PCOS") || conditions.includes("Diabetes")) {
    carb *= 0.9
    protein *= 1.05
  }

  return { carb, protein }
}

// Format portion values to realistic Indian measurements
function formatPortion(value: number, component: string): string {
  if (component === "roti") {
    const rounded = Math.round(value * 2) / 2
    if (rounded === 0.5) return "½"
    if (rounded === 1.5) return "1½"
    if (rounded === 2.5) return "2½"
    return rounded.toString()
  }

  if (component === "riceCup" || component === "millet" || component === "dalCup") {
    const rounded = Math.round(value * 4) / 4
    if (rounded === 0.25) return "¼"
    if (rounded === 0.5) return "½"
    if (rounded === 0.75) return "¾"
    if (rounded === 1.25) return "1¼"
    if (rounded === 1.5) return "1½"
    if (rounded === 1.75) return "1¾"
    return rounded.toString()
  }

  if (component === "eggs") {
    return Math.round(value).toString()
  }

  if (component === "chickenG" || component === "fishG") {
    return Math.round(value / 10) * 10 + "g"
  }

  return Math.round(value).toString()
}

// Get component label
function getComponentLabel(key: string): string {
  const labels: Record<string, string> = {
    roti: "roti",
    riceCup: "cup rice",
    millet: "cup millet",
    eggs: "eggs",
    chickenG: "g chicken",
    fishG: "g fish",
    dalCup: "cup dal",
  }
  return labels[key] || key
}

// Calculate personalized serving size
export function getPersonalizedServing(recipe: Recipe, formData: FormData): string {
  const basePortion = DEFAULT_BASE_PORTIONS[recipe.name] || {}
  
  if (!basePortion || Object.keys(basePortion).length === 0) {
    return "Standard serving"
  }

  const bmiTier = getBMITier(formData.height, formData.weight)
  const multipliers = getMultipliers(bmiTier, formData.healthConditions)

  const adjustedPortion: BasePortion = {}

  // Apply multipliers to each component
  if (basePortion.roti) {
    adjustedPortion.roti = basePortion.roti * multipliers.carb
  }
  if (basePortion.riceCup) {
    adjustedPortion.riceCup = basePortion.riceCup * multipliers.carb
  }
  if (basePortion.millet) {
    adjustedPortion.millet = basePortion.millet * multipliers.carb
  }
  if (basePortion.dalCup) {
    adjustedPortion.dalCup = basePortion.dalCup * multipliers.protein
  }
  if (basePortion.eggs) {
    adjustedPortion.eggs = basePortion.eggs * multipliers.protein
  }
  if (basePortion.chickenG) {
    adjustedPortion.chickenG = basePortion.chickenG * multipliers.protein
  }
  if (basePortion.fishG) {
    adjustedPortion.fishG = basePortion.fishG * multipliers.protein
  }

  // Build serving string
  const servingParts: string[] = []

  // Order: carbs first, then proteins
  if (adjustedPortion.roti) {
    servingParts.push(`${formatPortion(adjustedPortion.roti, "roti")} roti`)
  }
  if (adjustedPortion.riceCup) {
    servingParts.push(`${formatPortion(adjustedPortion.riceCup, "riceCup")} cup rice`)
  }
  if (adjustedPortion.millet) {
    servingParts.push(`${formatPortion(adjustedPortion.millet, "millet")} cup millet`)
  }
  if (adjustedPortion.dalCup) {
    servingParts.push(`${formatPortion(adjustedPortion.dalCup, "dalCup")} cup dal`)
  }
  if (adjustedPortion.eggs) {
    servingParts.push(`${formatPortion(adjustedPortion.eggs, "eggs")} eggs`)
  }
  if (adjustedPortion.chickenG) {
    servingParts.push(`${formatPortion(adjustedPortion.chickenG, "chickenG")}`)
  }
  if (adjustedPortion.fishG) {
    servingParts.push(`${formatPortion(adjustedPortion.fishG, "fishG")}`)
  }

  return servingParts.length > 0 ? servingParts.join(" + ") : "Standard serving"
}

// Generate meal explanation based on user profile
export function generateMealExplanation(recipe: Recipe, formData: FormData): string {
  const reasons: string[] = []
  const conditions = formData.healthConditions
  const goal = formData.nutritionGoals[0]
  const weight = formData.weight
  const height = formData.height

  // Check conditions
  if (conditions.includes("PCOS")) {
    reasons.push("high-protein, low-glycemic")
  } else if (conditions.includes("Diabetes")) {
    reasons.push("balanced carbs and protein for steady blood sugar")
  }

  if (conditions.includes("Anemia") || conditions.includes("Iron Deficiency")) {
    if (recipe.nutrition.iron > 2) {
      reasons.push("iron-rich")
    }
  }

  // Check weight goal
  const heightInMeters = height / 100
  const bmi = weight / (heightInMeters * heightInMeters)

  if (goal === "Weight loss" || bmi >= 25) {
    reasons.push("lower-carb, high-satiety")
  } else if (goal === "Muscle Building" || goal === "Weight gain") {
    if (recipe.nutrition.protein > 15) {
      reasons.push("high-protein for muscle recovery")
    }
  }

  // Build explanation
  if (reasons.length === 0) {
    return "Nutritionally balanced meal to support your health goals."
  }

  if (reasons.length === 1) {
    return `${reasons[0].charAt(0).toUpperCase()}${reasons[0].slice(1)} meal to support your health.`
  }

  const firstReason = reasons[0]
  const secondReason = reasons[1]
  return `${firstReason.charAt(0).toUpperCase()}${firstReason.slice(1)}, ${secondReason} meal to support your health.`
}

// Load user profile from localStorage
export function loadUserProfile(): FormData | null {
  if (typeof window === "undefined") return null
  
  const saved = localStorage.getItem("sakhiUser")
  if (!saved) return null
  
  try {
    return JSON.parse(saved)
  } catch {
    return null
  }
}

// Save user profile to localStorage
export function saveUserProfile(profile: FormData): void {
  if (typeof window === "undefined") return
  
  localStorage.setItem("sakhiUser", JSON.stringify(profile))
}

// Clear saved user profile
export function clearUserProfile(): void {
  if (typeof window === "undefined") return
  
  localStorage.removeItem("sakhiUser")
}

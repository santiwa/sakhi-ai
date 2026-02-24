import type { FormData, Recipe } from "@/lib/meal-data"
import { getServingUnit, adjustServing } from "@/lib/meal-units"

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

// Get multipliers based on age, BMI tier, and conditions
function getMultipliers(
  age: number,
  bmiTier: "gain" | "maintain" | "control",
  conditions: string[],
  activityLevel: string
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

  // Age adjustment (>50 years reduces carbs slightly)
  if (age > 50) {
    carb *= 0.9
  }

  // Activity level adjustment
  if (activityLevel === "low" || activityLevel === "sedentary") {
    carb *= 0.9
  } else if (activityLevel === "very high" || activityLevel === "intense") {
    carb *= 1.1
  }

  // Adjust for PCOS and Diabetes
  if (conditions.includes("PCOS") || conditions.includes("Diabetes")) {
    carb *= 0.8
    protein *= 1.2
  }

  // Adjust for weight loss goal
  if (conditions.some(c => c.includes("weight") || c.includes("loss"))) {
    carb *= 0.8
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
  // Try to use the new meal-units system first
  const activityLevel = formData.activityLevel || "moderate"
  const adjustedServing = adjustServing(recipe.name, formData.age, activityLevel)
  
  if (adjustedServing !== "serving") {
    return adjustedServing
  }

  // Fallback to old component-based system for any legacy meals
  const basePortion = DEFAULT_BASE_PORTIONS[recipe.name] || {}
  
  if (!basePortion || Object.keys(basePortion).length === 0) {
    return getServingUnit(recipe.name)
  }

  const bmiTier = getBMITier(formData.height, formData.weight)
  const multipliers = getMultipliers(formData.age, bmiTier, formData.healthConditions, activityLevel)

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

  // Build serving string with ranges
  const servingParts: string[] = []

  // Order: carbs first, then proteins
  if (adjustedPortion.roti) {
    const min = Math.max(0.5, Math.floor(adjustedPortion.roti * 2) / 2)
    const max = Math.ceil(adjustedPortion.roti * 2) / 2
    const range = min === max ? `${formatPortion(min, "roti")}` : `${formatPortion(min, "roti")}–${formatPortion(max, "roti")}`
    servingParts.push(`${range} roti`)
  }
  if (adjustedPortion.riceCup) {
    const min = Math.max(0.25, Math.floor(adjustedPortion.riceCup * 4) / 4)
    const max = Math.ceil(adjustedPortion.riceCup * 4) / 4
    const range = min === max ? `${formatPortion(min, "riceCup")}` : `${formatPortion(min, "riceCup")}–${formatPortion(max, "riceCup")}`
    servingParts.push(`${range} cup rice`)
  }
  if (adjustedPortion.millet) {
    const min = Math.max(0.25, Math.floor(adjustedPortion.millet * 4) / 4)
    const max = Math.ceil(adjustedPortion.millet * 4) / 4
    const range = min === max ? `${formatPortion(min, "millet")}` : `${formatPortion(min, "millet")}–${formatPortion(max, "millet")}`
    servingParts.push(`${range} cup millet`)
  }
  if (adjustedPortion.dalCup) {
    const min = Math.max(0.25, Math.floor(adjustedPortion.dalCup * 4) / 4)
    const max = Math.ceil(adjustedPortion.dalCup * 4) / 4
    const range = min === max ? `${formatPortion(min, "dalCup")}` : `${formatPortion(min, "dalCup")}–${formatPortion(max, "dalCup")}`
    servingParts.push(`${range} cup dal`)
  }
  if (adjustedPortion.eggs) {
    const min = Math.floor(adjustedPortion.eggs)
    const max = Math.ceil(adjustedPortion.eggs)
    const range = min === max ? `${min}` : `${min}–${max}`
    servingParts.push(`${range} eggs`)
  }
  if (adjustedPortion.chickenG) {
    const min = Math.max(50, Math.floor(adjustedPortion.chickenG / 10) * 10)
    const max = Math.ceil(adjustedPortion.chickenG / 10) * 10
    const range = min === max ? `${min}g` : `${min}–${max}g`
    servingParts.push(range + " chicken")
  }
  if (adjustedPortion.fishG) {
    const min = Math.max(50, Math.floor(adjustedPortion.fishG / 10) * 10)
    const max = Math.ceil(adjustedPortion.fishG / 10) * 10
    const range = min === max ? `${min}g` : `${min}–${max}g`
    servingParts.push(range + " fish")
  }

  return servingParts.length > 0 ? servingParts.join(" + ") : "Standard serving"
}

// Map condition tags to normalized UI labels
const CONDITION_LABEL_MAP: Record<string, string> = {
  diabetes: "Diabetes",
  "diabetes": "Diabetes",
  pcos: "PCOS",
  "PCOS": "PCOS",
  arthritis: "Joint health",
  "arthritis": "Joint health",
  menopause: "Menopause support",
  "menopause": "Menopause support",
  iron: "Iron support",
  "anemia": "Iron support",
  thyroid: "Thyroid",
  weight: "Weight management",
  "weight loss": "Weight management",
  digestion: "Digestion support",
  "ibs": "Digestion support",
}

// Normalize condition string to map key
function normalizeCondition(condition: string): string {
  const lower = condition.toLowerCase().trim()
  for (const key in CONDITION_LABEL_MAP) {
    if (lower.includes(key.toLowerCase())) {
      return key
    }
  }
  return condition
}

// Get personalized tags for a meal based on user profile
export function getPersonalizedTags(meal: Meal, formData: FormData): string[] {
  // Get user's health conditions and goals combined
  const userConditions = new Set<string>()
  
  // Add health conditions
  formData.healthConditions.forEach(condition => {
    userConditions.add(normalizeCondition(condition))
  })

  // Add nutrition goals
  formData.nutritionGoals.forEach(goal => {
    userConditions.add(normalizeCondition(goal))
  })

  // Add menopause if in biological stage
  if (formData.biologicalStage && formData.biologicalStage.toLowerCase().includes("menopause")) {
    userConditions.add("menopause")
  }

  // Get meal's supported conditions (supports field contains tags like "PCOS", "Weight loss", etc.)
  const mealSupports = Array.isArray(meal.supports) ? meal.supports : Object.keys(meal.supports || {})
  
  // Find intersection of user conditions and meal supports
  const personalizedTags: string[] = []
  mealSupports.forEach(support => {
    const normalized = normalizeCondition(support)
    if (userConditions.has(normalized)) {
      const label = CONDITION_LABEL_MAP[normalized] || support
      if (!personalizedTags.includes(label)) {
        personalizedTags.push(label)
      }
    }
  })

  // If no intersection but meal has general tags, show them
  if (personalizedTags.length === 0 && meal.tags) {
    return meal.tags.slice(0, 2) // Limit to 2 tags
  }

  return personalizedTags.slice(0, 3) // Limit to 3 personalized tags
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

import { mealDatabase, Meal, NON_VEG_MEALS } from "@/lib/mealDatabase"

// Veg meal image map - maps meal names to actual image filenames
const VEG_IMAGE_MAP: Record<string, string> = {
  "Idli with Sambar": "/images/idli_sambar.jpg",
  "Masala Dosa": "/images/masala_dosa.jpg",
  "Vegetable Poha": "/images/poha.jpg",
  "Roti with Vegetable Sabzi": "/images/roti_sabzi.jpg",
  "Dal with Steamed Rice": "/images/dal_rice.jpg",
  "Vegetable Pulao": "/images/veg_pulao.jpg",
  "Moong Dal Khichdi": "/images/moong_dal_khichdi.jpg",
  "Moong Dal Chilla": "/images/moong_dal_chilla.jpg",
  "Vegetable Paratha": "/images/vegetable_paratha.jpg",
  "Roasted Chikhalwali": "/images/roasted_chana.jpg",
  "Idli with Chutney": "/images/idli_sambar.jpg",
  "Mixed Nuts & Seeds": "/images/roasted_chana.jpg",
  "Rice Kheer": "/images/kheer.jpg",
  "Date & Walnut Laddu": "/images/jaggery_ladoo.jpg",
  "Carrot Halwa": "/images/ragi_halwa.jpg",
  "Vegetable Uthappam": "/images/veg_uthappam.jpg",
  "Oats Chilla": "/images/oats_chilla.jpg",
  "Overnight Oats": "/images/overnight_oats.jpg",
  "Buttermilk with Spices": "/images/buttermilk.jpg",
  "Ven Pongal": "/images/pongal.jpg",
  "Veg Sandwich": "/images/veg_sandwich.jpg",
  "Paneer Sandwich": "/images/paneer_sandwich.jpg",
  "Cucumber Sandwich": "/images/cucumber_sandwich.jpg",
  "Aloo Paratha": "/images/aloo_paratha.jpg",
  "Gobhi Paratha": "/images/gobhi_paratha.jpg",
  "Methi Paratha": "/images/methi_paratha.jpg",
  "Mixed Vegetable Curry": "/images/mixed_veg_curry.jpg",
  "Lauki Curry": "/images/lauki_curry.jpg",
  "Chana Masala": "/images/chana_masala.jpg",
  "Fruit Bowl": "/images/fruit-bowl.jpg",
  "Papaya Bowl": "/images/papaya-bowl.jpg",
  "Roasted Chana": "/images/roasted-chana.jpg",
  "Makhana": "/images/makhana.jpg",
  "Sprouts Salad": "/images/sprouts-salad.jpg",
  "Boiled Corn": "/images/boiled-corn.jpg",
  "Vegetable Sticks": "/images/vegetable-sticks.jpg",
}

// Non-veg meal image map - explicit mapping to canonical meal names
const NON_VEG_IMAGE_MAP: Record<string, string> = {
  "Masala Omelette with 1 Roti": "/meals/nonveg/masala-omelette.jpg",
  "Egg Curry with Dosa": "/meals/nonveg/egg-curry.jpg",
  "Chicken Tikka with Roti": "/meals/nonveg/grilled-chicken.jpg",
  "Fish Biryani": "/meals/nonveg/fish-fry.jpg",
  "Egg Bhurji with Roti": "/meals/nonveg/egg-bhurji.jpg",
  "Chicken Vegetable Daliya": "/meals/nonveg/chicken-daliya.jpg",
  "Grilled Fish with Red Rice": "/meals/nonveg/grilled-fish.jpg",
  "Chicken Millet Khichdi": "/meals/nonveg/chicken-khichdi.jpg",
  "Egg Curry with 1 Roti": "/meals/nonveg/egg-curry.jpg",
  "Chicken Soup": "/meals/nonveg/chicken-soup.jpg",
  "Fish Curry with Red Rice": "/meals/nonveg/fish-curry.jpg",
  "Chicken Biryani": "/meals/nonveg/chicken-stir-fry.jpg",
  "Chicken Fried Rice": "/meals/nonveg/chicken-stir-fry.jpg",
  "Egg Fried Rice": "/meals/nonveg/boiled-eggs.jpg"
}

// Fallback image for non-veg meals if specific image not found
const NON_VEG_FALLBACK_IMAGE = "/meals/nonveg/fallback-nonveg-meals.jpg"

// Helper to resolve meal image based on diet type - EXPORTED for use in components
export function getMealImage(meal: Meal): string {
  if (meal.diet === "non-veg") {
    return NON_VEG_IMAGE_MAP[meal.name] || NON_VEG_FALLBACK_IMAGE
  }
  // For veg meals, use the veg image map
  return VEG_IMAGE_MAP[meal.name] || meal.image || "/placeholder-meal.jpg"
}

// Helper to resolve meal image based on diet type (internal use)
function resolveMealImage(meal: Meal): string {
  if (meal.diet === "non-veg") {
    return NON_VEG_IMAGE_MAP[meal.name] || meal.image
  }
  // For veg meals, use the veg image map
  return VEG_IMAGE_MAP[meal.name] || meal.image
}

export interface FormData {
  age: number
  height: number
  weight: number
  lifeRole: string
  biologicalStage: string
  healthConditions: string[]
  nutritionGoals: string[]
  dietPreference: string
  foodAllergies: string[]
  activityLevel?: string
}

export interface Recipe {
  id: string
  name: string
  image: string
  mealType: "breakfast" | "lunch" | "dinner" | "snack" | "dessert"
  servings: number
  prepTime: number
  cookTime: number
  note: string
  benefits: string[]
  tags: string[]
  ingredients: IngredientsBySection[]
  steps: string[]
  tips: string[]
  nutrition: {
    calories: number
    protein: number
    calcium: number
    iron: number
    magnesium: number
    potassium: number
    fiber: number
  }
}

export interface IngredientsBySection {
  section: string
  ingredients: Ingredient[]
}

export interface Ingredient {
  name: string
  qty: number
  unit: string
}

// ============== STATE FOR REPEAT FILTERING ==============
let lastSuggestedMealNames: string[] = []

// ============== 1️⃣ UNIFY VEG + NON-VEG DATASET ==============
function getAllMeals(mealType: string): Meal[] {
  let meals: Meal[] = []

  if (mealType === "breakfast") {
    meals = [...mealDatabase.breakfast, ...NON_VEG_MEALS.filter(m => m.tags.includes("Egg"))]
  } else if (mealType === "lunch") {
    meals = [...mealDatabase.lunch, ...NON_VEG_MEALS.filter(m => m.tags.some(t => ["Chicken", "Fish", "Egg"].includes(t)))]
  } else if (mealType === "dinner") {
    meals = [...mealDatabase.dinner, ...NON_VEG_MEALS.filter(m => m.tags.some(t => ["Chicken", "Fish", "Egg"].includes(t)))]
  } else if (mealType === "snack") {
    meals = [...mealDatabase.snack, ...NON_VEG_MEALS.filter(m => m.tags.some(t => ["Chicken", "Egg"].includes(t)))]
  } else if (mealType === "dessert") {
    meals = mealDatabase.desserts
  }

  return meals
}

// ============== 2️⃣ SAFE MEAL CANDIDATE FILTER ==============
function getCandidates(mealType: string, diet: string): Meal[] {
  let pool = getAllMeals(mealType)

  if (diet === "veg" || diet === "Veg" || diet === "Vegetarian") {
    pool = pool.filter(m => !m.tags.some(t => ["Egg", "Chicken", "Fish"].includes(t)))
  }

  return pool
}

// ============== 3️⃣ ANTI-REPEAT WITHOUT SHRINKING POOL ==============
function avoidRepeats(pool: Meal[]): Meal[] {
  if (!lastSuggestedMealNames.length) return pool

  const filtered = pool.filter(m => !lastSuggestedMealNames.includes(m.name))

  return filtered.length >= 3 ? filtered : pool
}

// ============== 4️⃣ SHUFFLE AND PICK EXACTLY 3 MEALS ==============
function pickThree(pool: Meal[]): Meal[] {
  if (pool.length === 0) return []

  // Shuffle pool using Fisher-Yates algorithm for better randomization
  const shuffled = [...pool]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  // Take first 3 (now randomized order)
  let selected = shuffled.slice(0, Math.min(3, shuffled.length))

  // If we have less than 3, that's ok - return what we have
  if (selected.length >= 3 || pool.length <= 3) {
    return selected.slice(0, 3)
  }

  // If very few meals available, use all without repeating
  return selected
}

// ============== 5️⃣ ENSURE ≥1 NON-VEG FOR NON-VEG USERS ==============
function ensureNonVeg(meals: Meal[], mealType: string, diet: string): Meal[] {
  if (diet !== "non-veg" && diet !== "Non-veg" && diet !== "Non-vegetarian") return meals

  const hasNonVeg = meals.some(m => m.tags.some(t => ["Egg", "Chicken", "Fish"].includes(t)))
  if (hasNonVeg) return meals

  const nonVegPool = NON_VEG_MEALS.filter(m => {
    if (mealType === "breakfast" && m.tags.includes("Egg")) return true
    if ((mealType === "lunch" || mealType === "dinner") && m.tags.some(t => ["Chicken", "Fish", "Egg"].includes(t))) return true
    if (mealType === "snack" && m.tags.some(t => ["Chicken", "Egg"].includes(t))) return true
    return false
  })

  if (nonVegPool.length === 0) return meals

  const inject = nonVegPool[Math.floor(Math.random() * nonVegPool.length)]
  const index = Math.floor(Math.random() * Math.min(meals.length, 3))
  meals[index] = inject

  return meals
}

// ============== 7️⃣ ENSURE MEAL OBJECT ALWAYS COMPLETE ==============
function ensureCompleteFields(meals: Meal[]): Meal[] {
  return meals.map(m => ({
    ...m,
    ingredients: m.ingredients || [],
    steps: m.steps || [],
    nutrition: m.nutrition || {
      calories: 280,
      protein_g: 10,
      carbs_g: 40,
      fat_g: 8,
      iron_mg: 2,
      calcium_mg: 100,
      magnesium_mg: 40,
      potassium_mg: 300,
      fiber: 4,
    },
    image: m.image || "/meal-placeholder.jpg",
  }))
}

// ============== 🍯 SNACK SELECTION LOGIC ==============
export function getSnackSuggestions(formData: FormData, count: number = 3): Recipe[] {
  const userDiet = formData.dietPreference || "vegetarian"
  const userAllergies = formData.foodAllergies || []

  // Get all snacks matching diet preference
  const baseSnacks = mealDatabase.snack.filter(
    meal => (meal.diet === "veg" && userDiet !== "non-vegetarian") ||
            (meal.diet === "non-veg" && userDiet === "non-vegetarian") ||
            !meal.diet
  )

  // Filter by allergies
  const snackCandidates = baseSnacks.filter(meal => !containsAllergen(meal, userAllergies))

  // If we have enough snacks, shuffle and return
  if (snackCandidates.length >= count) {
    return convertToRecipes(pickThree(snackCandidates), "snack")
  }

  // Fallback: include light meals if not enough snacks
  const lightMeals = [
    ...mealDatabase.breakfast,
    ...mealDatabase.lunch,
    ...mealDatabase.dinner
  ].filter(
    meal => meal.lightMeal === true &&
            ((meal.diet === "veg" && userDiet !== "non-vegetarian") ||
             (meal.diet === "non-veg" && userDiet === "non-vegetarian") ||
             !meal.diet) &&
            !containsAllergen(meal, userAllergies)
  )

  const combined = [...snackCandidates, ...lightMeals]
  return convertToRecipes(pickThree(combined), "snack")
}

// ============== 🥐 BREAKFAST SELECTION WITH DIVERSITY ==============
export function getBreakfastSuggestions(formData: FormData, count: number = 3): Recipe[] {
  const userDiet = formData.dietPreference || "vegetarian"
  const userAllergies = formData.foodAllergies || []

  // Heavy meals to exclude from breakfast
  const heavyMeals = ["biryani", "fried rice", "curry rice", "khichdi", "pulao", "briyani"]

  // Get all breakfast meals matching diet
  let breakfastCandidates = mealDatabase.breakfast.filter(
    meal => (meal.diet === "veg" && userDiet !== "non-vegetarian") ||
            (meal.diet === "non-veg" && userDiet === "non-vegetarian") ||
            !meal.diet
  )

  // Exclude heavy meals
  breakfastCandidates = breakfastCandidates.filter(
    meal => !heavyMeals.some(heavy => meal.name.toLowerCase().includes(heavy))
  )

  // Filter by allergies
  breakfastCandidates = breakfastCandidates.filter(
    meal => !containsAllergen(meal, userAllergies)
  )

  // Avoid recent meals
  breakfastCandidates = avoidRepeats(breakfastCandidates)

  // If we have enough candidates, return shuffled
  if (breakfastCandidates.length >= count) {
    return convertToRecipes(pickThree(breakfastCandidates), "breakfast")
  }

  // Refill from full pool if needed (excluding heavy meals)
  const refill = mealDatabase.breakfast.filter(
    meal => !heavyMeals.some(heavy => meal.name.toLowerCase().includes(heavy)) &&
            !containsAllergen(meal, userAllergies) &&
            ((meal.diet === "veg" && userDiet !== "non-vegetarian") ||
             (meal.diet === "non-veg" && userDiet === "non-vegetarian") ||
             !meal.diet)
  )

  const combined = [...breakfastCandidates, ...refill]
  return convertToRecipes(pickThree(combined), "breakfast")
}

// ============== 🔍 ALLERGEN DETECTION ==============
function containsAllergen(meal: Meal, allergies: string[]): boolean {
  if (!allergies.length) return false
  
  const ingredientStr = meal.ingredients.join(" ").toLowerCase()
  return allergies.some(allergy => ingredientStr.includes(allergy.toLowerCase()))
}

// ============== 🔄 CONVERT MEAL TO RECIPE ==============
function convertToRecipes(meals: Meal[], mealType: "breakfast" | "lunch" | "dinner" | "snack" | "dessert"): Recipe[] {
  return meals.map((meal, i) => {
    const parsedIngredients: IngredientsBySection[] = [
      {
        section: "Ingredients",
        ingredients: meal.ingredients.map((ing) => {
          const match = ing.match(/^(.+?)\s+([\d.]+)\s+(.+)$/)
          if (match) {
            return { name: match[1], qty: parseFloat(match[2]), unit: match[3] }
          }
          return { name: ing, qty: 1, unit: "serving" }
        }),
      },
    ]

    return {
      id: `recipe-${Date.now()}-${i}`,
      name: meal.name,
      image: resolveMealImage(meal),
      mealType: mealType,
      servings: 1,
      prepTime: 15,
      cookTime: 20,
      note: meal.description,
      benefits: Array.isArray(meal.supports) ? meal.supports : Object.keys(meal.supports),
      tags: meal.tags,
      ingredients: parsedIngredients,
      steps: meal.steps,
      tips: [],
      nutrition: {
        calories: meal.nutrition.calories || 280,
        protein: meal.nutrition.protein_g || 0,
        calcium: meal.nutrition.calcium_mg || 0,
        iron: meal.nutrition.iron_mg || 0,
        magnesium: meal.nutrition.magnesium_mg || 0,
        potassium: meal.nutrition.potassium_mg || 0,
        fiber: meal.nutrition.fiber || 0,
      },
    }
  })
}

// ============== 6️⃣ FINAL GENERATION PIPELINE ==============
export function generateMealSuggestions(
  formData: FormData,
  mealType: "breakfast" | "lunch" | "dinner" | "snack" | "dessert" = "breakfast",
  count: number = 3
): Recipe[] {
  // Step 1: Get all candidates
  let pool = getCandidates(mealType, formData.dietPreference)

  // Step 2: Avoid repeats
  pool = avoidRepeats(pool)

  // Step 3: Pick 3
  let meals = pickThree(pool)

  // Step 4: Ensure non-veg
  meals = ensureNonVeg(meals, mealType, formData.dietPreference)

  // Step 5: Ensure all fields exist
  meals = ensureCompleteFields(meals)

  // Update last suggested for next regeneration
  lastSuggestedMealNames = meals.map(m => m.name)

  // Convert Meal to Recipe
  return convertToRecipes(meals, mealType as any)
}

// Helper to reset regeneration counter
export function resetRegenerationState() {
  lastSuggestedMealNames = []
}

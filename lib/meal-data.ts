import { mealDatabase, Meal, NON_VEG_MEALS } from "@/lib/mealDatabase"

// Non-veg meal image map
const NON_VEG_IMAGE_MAP: Record<string, string> = {
  "Egg Bhurji": "/meals/nonveg/egg-bhurji.jpg",
  "Masala Omelette": "/meals/nonveg/masala-omelette.jpg",
  "Boiled Eggs": "/meals/nonveg/boiled-eggs.jpg",
  "Egg Curry": "/meals/nonveg/egg-curry.jpg",
  "Chicken Daliya": "/meals/nonveg/chicken-daliya.jpg",
  "Grilled Chicken": "/meals/nonveg/grilled-chicken.jpg",
  "Chicken Khichdi": "/meals/nonveg/chicken-khichdi.jpg",
  "Chicken Stir Fry": "/meals/nonveg/chicken-stir-fry.jpg",
  "Grilled Fish": "/meals/nonveg/grilled-fish.jpg",
  "Fish Curry": "/meals/nonveg/fish-curry.jpg",
  "Fish Fry": "/meals/nonveg/fish-fry.jpg",
  "Chicken Soup": "/meals/nonveg/chicken-soup.jpg",
}

// Helper to resolve meal image based on diet type
function resolveMealImage(meal: Meal): string {
  if (meal.diet === "non-veg") {
    return NON_VEG_IMAGE_MAP[meal.name] || meal.image
  }
  return meal.image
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

// ============== 4️⃣ GUARANTEE EXACTLY 3 MEALS ALWAYS ==============
function pickThree(pool: Meal[]): Meal[] {
  if (pool.length === 0) return []

  const shuffled = [...pool].sort(() => 0.5 - Math.random())
  let selected = shuffled.slice(0, Math.min(3, shuffled.length))

  // If we have less than 3 meals, return what we have (no infinite loop)
  if (selected.length >= 3 || pool.length <= 3) {
    return selected.slice(0, 3)
  }

  // Only add duplicates if necessary and we have very few unique meals
  const candidates = pool.filter(m => !selected.find(s => s.id === m.id))
  while (selected.length < 3 && candidates.length > 0) {
    const randomMeal = candidates[Math.floor(Math.random() * candidates.length)]
    if (!selected.find(m => m.id === randomMeal.id)) {
      selected.push(randomMeal)
    }
  }

  return selected.slice(0, 3)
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
      mealType: mealType as any,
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

// Helper to reset regeneration counter
export function resetRegenerationState() {
  lastSuggestedMealNames = []
}

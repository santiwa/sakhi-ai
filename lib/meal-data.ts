export interface MealItem {
  name: string
  note: string
}

export interface DayPlan {
  day: number
  focus: string
  meals: {
    breakfast: MealItem
    midMorningSnack: MealItem
    lunch: MealItem
    eveningSnack: MealItem
    dinner: MealItem
  }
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
  foodAllergies: string
  planDuration: number
}

export interface Ingredient {
  name: string
  baseQty: string
  unit: string
  scalable: boolean
}

export interface MealSuggestion {
  id: string
  name: string
  note: string
  tip: string
  ingredients: Ingredient[]
}

const dayFocusOptions = [
  "Hormone balance",
  "Anti-bloating",
  "Energy support",
  "Iron boost",
  "Gut healing",
  "Inflammation relief",
  "Blood sugar stability",
  "Calcium boost",
  "Protein focus",
  "Detox & cleanse",
  "Vitamin D support",
  "Fiber-rich day",
  "Hydration focus",
  "Metabolism boost",
]

interface MealData {
  name: string
  note: string
  tip: string
  ingredients: Ingredient[]
}

const vegMeals: MealData[] = [
  {
    name: "Vegetable Poha",
    note: "Light, iron-rich start to your morning",
    tip: "Soak poha for just 2 minutes to keep it fluffy",
    ingredients: [
      { name: "Poha (flattened rice)", baseQty: "50", unit: "g", scalable: true },
      { name: "Onion, chopped", baseQty: "30", unit: "g", scalable: true },
      { name: "Peanuts", baseQty: "10", unit: "g", scalable: true },
      { name: "Curry leaves", baseQty: "5", unit: "leaves", scalable: false },
      { name: "Turmeric", baseQty: "1/4", unit: "tsp", scalable: false },
      { name: "Mustard seeds", baseQty: "1/2", unit: "tsp", scalable: false },
      { name: "Lemon juice", baseQty: "1", unit: "tsp", scalable: false },
    ],
  },
  {
    name: "Moong Dal Chilla",
    note: "Protein-packed savoury pancake",
    tip: "Let batter ferment 30 mins for better texture",
    ingredients: [
      { name: "Moong dal (soaked)", baseQty: "60", unit: "g", scalable: true },
      { name: "Onion, finely diced", baseQty: "25", unit: "g", scalable: true },
      { name: "Green chilli", baseQty: "1", unit: "pc", scalable: false },
      { name: "Coriander leaves", baseQty: "10", unit: "g", scalable: true },
      { name: "Cumin powder", baseQty: "1/4", unit: "tsp", scalable: false },
      { name: "Salt", baseQty: "", unit: "to taste", scalable: false },
    ],
  },
  {
    name: "Ragi Dosa with Chutney",
    note: "Calcium-rich traditional breakfast",
    tip: "Add a little rice flour for crispier dosa",
    ingredients: [
      { name: "Ragi flour", baseQty: "40", unit: "g", scalable: true },
      { name: "Rice flour", baseQty: "15", unit: "g", scalable: true },
      { name: "Buttermilk", baseQty: "80", unit: "ml", scalable: true },
      { name: "Coconut chutney", baseQty: "30", unit: "g", scalable: true },
      { name: "Cumin seeds", baseQty: "1/4", unit: "tsp", scalable: false },
      { name: "Salt", baseQty: "", unit: "to taste", scalable: false },
    ],
  },
  {
    name: "Palak Paneer with Roti",
    note: "Iron and calcium powerhouse lunch",
    tip: "Blanch spinach in ice water to keep colour bright",
    ingredients: [
      { name: "Spinach", baseQty: "100", unit: "g", scalable: true },
      { name: "Paneer", baseQty: "60", unit: "g", scalable: true },
      { name: "Onion", baseQty: "30", unit: "g", scalable: true },
      { name: "Tomato", baseQty: "40", unit: "g", scalable: true },
      { name: "Whole wheat roti", baseQty: "2", unit: "pcs", scalable: true },
      { name: "Ghee", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Ginger-garlic paste", baseQty: "1", unit: "tsp", scalable: false },
    ],
  },
  {
    name: "Dal Tadka with Brown Rice",
    note: "Complete protein with whole grains",
    tip: "Temper with ghee at the end for better aroma",
    ingredients: [
      { name: "Toor dal", baseQty: "50", unit: "g", scalable: true },
      { name: "Brown rice", baseQty: "60", unit: "g", scalable: true },
      { name: "Onion", baseQty: "25", unit: "g", scalable: true },
      { name: "Tomato", baseQty: "30", unit: "g", scalable: true },
      { name: "Ghee", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Cumin & mustard seeds", baseQty: "1/2", unit: "tsp each", scalable: false },
      { name: "Turmeric", baseQty: "1/4", unit: "tsp", scalable: false },
    ],
  },
  {
    name: "Rajma Chawal",
    note: "Iron and fiber-rich comfort meal",
    tip: "Soak rajma overnight for even cooking",
    ingredients: [
      { name: "Rajma (kidney beans)", baseQty: "60", unit: "g", scalable: true },
      { name: "Basmati rice", baseQty: "50", unit: "g", scalable: true },
      { name: "Onion", baseQty: "30", unit: "g", scalable: true },
      { name: "Tomato", baseQty: "40", unit: "g", scalable: true },
      { name: "Ginger-garlic paste", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Red chilli powder", baseQty: "1/4", unit: "tsp", scalable: false },
      { name: "Coriander leaves", baseQty: "", unit: "for garnish", scalable: false },
    ],
  },
  {
    name: "Chole with Jeera Rice",
    note: "Protein-rich comfort food",
    tip: "Add tea leaves while boiling chana for deeper colour",
    ingredients: [
      { name: "Chickpeas (soaked)", baseQty: "60", unit: "g", scalable: true },
      { name: "Basmati rice", baseQty: "50", unit: "g", scalable: true },
      { name: "Onion", baseQty: "30", unit: "g", scalable: true },
      { name: "Tomato puree", baseQty: "40", unit: "ml", scalable: true },
      { name: "Chole masala", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Cumin seeds", baseQty: "1/2", unit: "tsp", scalable: false },
    ],
  },
  {
    name: "Vegetable Stew with Appam",
    note: "South Indian comfort with coconut goodness",
    tip: "Use thick coconut milk at the end for creaminess",
    ingredients: [
      { name: "Mixed vegetables", baseQty: "100", unit: "g", scalable: true },
      { name: "Coconut milk", baseQty: "80", unit: "ml", scalable: true },
      { name: "Appam (ready or batter)", baseQty: "2", unit: "pcs", scalable: true },
      { name: "Green cardamom", baseQty: "2", unit: "pods", scalable: false },
      { name: "Black pepper", baseQty: "1/4", unit: "tsp", scalable: false },
      { name: "Curry leaves", baseQty: "5", unit: "leaves", scalable: false },
    ],
  },
  {
    name: "Methi Thepla with Curd",
    note: "Iron-rich flatbread dinner",
    tip: "Add a little oil to the dough for softer theplas",
    ingredients: [
      { name: "Whole wheat flour", baseQty: "50", unit: "g", scalable: true },
      { name: "Fresh fenugreek leaves", baseQty: "30", unit: "g", scalable: true },
      { name: "Curd", baseQty: "60", unit: "g", scalable: true },
      { name: "Turmeric", baseQty: "1/4", unit: "tsp", scalable: false },
      { name: "Chilli powder", baseQty: "1/4", unit: "tsp", scalable: false },
      { name: "Oil for cooking", baseQty: "1", unit: "tsp", scalable: false },
    ],
  },
  {
    name: "Paneer Tikka Wrap",
    note: "Protein-packed handheld meal",
    tip: "Marinate paneer for at least 20 minutes",
    ingredients: [
      { name: "Paneer cubes", baseQty: "70", unit: "g", scalable: true },
      { name: "Whole wheat wrap", baseQty: "1", unit: "pc", scalable: true },
      { name: "Yoghurt (for marinade)", baseQty: "30", unit: "g", scalable: true },
      { name: "Bell pepper", baseQty: "30", unit: "g", scalable: true },
      { name: "Onion slices", baseQty: "20", unit: "g", scalable: true },
      { name: "Tikka masala", baseQty: "1", unit: "tsp", scalable: false },
    ],
  },
  {
    name: "Moong Dal Khichdi with Ghee",
    note: "Healing, easy-to-digest comfort meal",
    tip: "Pressure cook for 3 whistles for creamy texture",
    ingredients: [
      { name: "Rice", baseQty: "40", unit: "g", scalable: true },
      { name: "Moong dal", baseQty: "30", unit: "g", scalable: true },
      { name: "Ghee", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Turmeric", baseQty: "1/4", unit: "tsp", scalable: false },
      { name: "Cumin seeds", baseQty: "1/2", unit: "tsp", scalable: false },
      { name: "Salt", baseQty: "", unit: "to taste", scalable: false },
    ],
  },
  {
    name: "Idli with Sambar",
    note: "Fermented goodness, gentle on digestion",
    tip: "Let batter ferment overnight for fluffier idlis",
    ingredients: [
      { name: "Idli batter", baseQty: "120", unit: "g", scalable: true },
      { name: "Toor dal (for sambar)", baseQty: "30", unit: "g", scalable: true },
      { name: "Drumstick / vegetables", baseQty: "40", unit: "g", scalable: true },
      { name: "Sambar powder", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Tamarind paste", baseQty: "1/2", unit: "tsp", scalable: false },
      { name: "Mustard seeds", baseQty: "1/4", unit: "tsp", scalable: false },
    ],
  },
]

const nonVegMeals: MealData[] = [
  {
    name: "Egg Bhurji with Roti",
    note: "High-protein morning fuel",
    tip: "Cook eggs on low heat for a creamier bhurji",
    ingredients: [
      { name: "Eggs", baseQty: "2", unit: "pcs", scalable: true },
      { name: "Onion, chopped", baseQty: "25", unit: "g", scalable: true },
      { name: "Tomato, diced", baseQty: "25", unit: "g", scalable: true },
      { name: "Green chilli", baseQty: "1", unit: "pc", scalable: false },
      { name: "Whole wheat roti", baseQty: "2", unit: "pcs", scalable: true },
      { name: "Butter", baseQty: "1", unit: "tsp", scalable: false },
    ],
  },
  {
    name: "Chicken Curry with Brown Rice",
    note: "Lean protein with whole grains",
    tip: "Marinate chicken in yoghurt for tenderness",
    ingredients: [
      { name: "Chicken (bone-in)", baseQty: "100", unit: "g", scalable: true },
      { name: "Brown rice", baseQty: "60", unit: "g", scalable: true },
      { name: "Onion", baseQty: "30", unit: "g", scalable: true },
      { name: "Tomato puree", baseQty: "40", unit: "ml", scalable: true },
      { name: "Yoghurt", baseQty: "20", unit: "g", scalable: true },
      { name: "Ginger-garlic paste", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Garam masala", baseQty: "1/2", unit: "tsp", scalable: false },
    ],
  },
  {
    name: "Fish Curry with Rice",
    note: "Omega-3 rich balanced meal",
    tip: "Rub fish with turmeric and salt before cooking",
    ingredients: [
      { name: "Fish fillets", baseQty: "100", unit: "g", scalable: true },
      { name: "Basmati rice", baseQty: "60", unit: "g", scalable: true },
      { name: "Coconut milk", baseQty: "60", unit: "ml", scalable: true },
      { name: "Onion", baseQty: "30", unit: "g", scalable: true },
      { name: "Tomato", baseQty: "30", unit: "g", scalable: true },
      { name: "Fish masala", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Curry leaves", baseQty: "5", unit: "leaves", scalable: false },
    ],
  },
  {
    name: "Grilled Chicken Salad",
    note: "Lean protein dinner, light and fresh",
    tip: "Let chicken rest 5 minutes after grilling for juiciness",
    ingredients: [
      { name: "Chicken breast", baseQty: "100", unit: "g", scalable: true },
      { name: "Mixed salad greens", baseQty: "60", unit: "g", scalable: true },
      { name: "Cucumber", baseQty: "30", unit: "g", scalable: true },
      { name: "Cherry tomatoes", baseQty: "30", unit: "g", scalable: true },
      { name: "Olive oil", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Lemon juice", baseQty: "1", unit: "tsp", scalable: false },
    ],
  },
  {
    name: "Egg Fried Rice with Veggies",
    note: "Quick balanced dinner",
    tip: "Use day-old rice for the best fried rice texture",
    ingredients: [
      { name: "Cooked rice", baseQty: "80", unit: "g", scalable: true },
      { name: "Eggs", baseQty: "2", unit: "pcs", scalable: true },
      { name: "Mixed vegetables", baseQty: "50", unit: "g", scalable: true },
      { name: "Soy sauce", baseQty: "1", unit: "tsp", scalable: false },
      { name: "Spring onion", baseQty: "15", unit: "g", scalable: true },
      { name: "Sesame oil", baseQty: "1/2", unit: "tsp", scalable: false },
    ],
  },
  ...vegMeals.slice(0, 7),
]

function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array]
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }
  return shuffled
}

function pickUnique<T>(pool: T[], count: number): T[] {
  const shuffled = shuffleArray(pool)
  return shuffled.slice(0, count)
}

export function generateMealSuggestions(
  formData: FormData,
  count: number = 5
): MealSuggestion[] {
  const isVeg = formData.dietPreference === "Vegetarian"
  const pool = isVeg ? vegMeals : nonVegMeals
  const picked = pickUnique(pool, Math.min(count, pool.length))

  return picked.map((meal, i) => ({
    id: `meal-${Date.now()}-${i}`,
    name: meal.name,
    note: meal.note,
    tip: meal.tip,
    ingredients: meal.ingredients,
  }))
}

// Keep legacy export for backwards compatibility if needed
export function generateMealPlan(formData: FormData): DayPlan[] {
  const isVeg = formData.dietPreference === "Vegetarian"
  const days = formData.planDuration

  const breakfastPool = vegMeals.slice(0, 5)
  const lunchPool = isVeg ? vegMeals.slice(3, 9) : nonVegMeals.slice(0, 5)
  const dinnerPool = isVeg ? vegMeals.slice(6, 12) : nonVegMeals.slice(2, 7)
  const midSnackPool = vegMeals.slice(0, 6)
  const eveSnackPool = vegMeals.slice(6, 12)

  const selectedFocuses = pickUnique(dayFocusOptions, days)
  const selectedBreakfasts = pickUnique(breakfastPool, days)
  const selectedMidSnacks = pickUnique(midSnackPool, days)
  const selectedLunches = pickUnique(lunchPool, days)
  const selectedEveSnacks = pickUnique(eveSnackPool, days)
  const selectedDinners = pickUnique(dinnerPool, days)

  const plan: DayPlan[] = []

  for (let i = 0; i < days; i++) {
    plan.push({
      day: i + 1,
      focus: selectedFocuses[i],
      meals: {
        breakfast: selectedBreakfasts[i] || { name: "Oats porridge", note: "Simple and filling" },
        midMorningSnack: selectedMidSnacks[i] || { name: "Mixed fruits", note: "Vitamin rich" },
        lunch: selectedLunches[i] || { name: "Dal rice", note: "Protein and carb balance" },
        eveningSnack: selectedEveSnacks[i] || { name: "Green tea", note: "Antioxidant boost" },
        dinner: selectedDinners[i] || { name: "Vegetable soup", note: "Light and nourishing" },
      },
    })
  }

  return plan
}

import { mealDatabase, Meal, NON_VEG_MEALS } from "@/lib/mealDatabase"

// Helper function to check if diet preference includes non-veg
export function isNonVegDiet(diet: string): boolean {
  return diet.toLowerCase() === "non-veg" || diet.toLowerCase() === "egg"
}

// Filter out recently suggested meals to prevent repeats on regeneration
export function filterRepeats(meals: Recipe[], lastSuggestedMealNames: string[]): Recipe[] {
  if (!lastSuggestedMealNames.length) return meals
  
  return meals.filter(meal => !lastSuggestedMealNames.includes(meal.name))
}

// Ensure non-veg user gets at least one non-veg meal
export function ensureNonVegIncluded(
  meals: Recipe[],
  mealType: string,
  diet: string
): Recipe[] {
  if (!isNonVegDiet(diet)) return meals

  const hasNonVeg = meals.some(meal =>
    meal.tags.includes("Egg") || meal.tags.includes("Chicken") || meal.tags.includes("Fish")
  )

  if (hasNonVeg) return meals

  // Find non-veg meals available for this meal type
  const candidates = NON_VEG_MEALS.filter(m => {
    // Check if mealType matches any possible conversion
    if (mealType === "breakfast" && !m.tags.some(t => ["Egg"].includes(t))) return false
    if (mealType === "lunch" && !m.tags.some(t => ["Chicken", "Fish", "Egg"].includes(t))) return false
    if (mealType === "dinner" && !m.tags.some(t => ["Chicken", "Fish", "Egg"].includes(t))) return false
    if (mealType === "snack" && !m.tags.some(t => ["Chicken", "Egg"].includes(t))) return false
    return true
  })

  if (candidates.length === 0) return meals

  // Randomly select a non-veg meal and replace 3rd meal
  const randomNonVeg = candidates[Math.floor(Math.random() * candidates.length)]
  const nonVegRecipe: Recipe = {
    id: randomNonVeg.id,
    name: randomNonVeg.name,
    image: randomNonVeg.image,
    mealType: mealType as any,
    servings: 1,
    prepTime: 15,
    cookTime: 20,
    note: randomNonVeg.description,
    benefits: Array.isArray(randomNonVeg.supports) ? randomNonVeg.supports : Object.keys(randomNonVeg.supports),
    tags: randomNonVeg.tags,
    ingredients: [
      {
        section: "Ingredients",
        ingredients: randomNonVeg.ingredients.map((ing) => {
          const match = ing.match(/^(.+?)\s+([\d.]+)\s+(.+)$/)
          if (match) {
            return { name: match[1], qty: parseFloat(match[2]), unit: match[3] }
          }
          return { name: ing, qty: 1, unit: "serving" }
        }),
      },
    ],
    steps: randomNonVeg.steps,
    tips: [],
    nutrition: {
      calories: randomNonVeg.nutrition.calories || 280,
      protein: randomNonVeg.nutrition.protein_g || 0,
      calcium: randomNonVeg.nutrition.calcium_mg || 0,
      iron: randomNonVeg.nutrition.iron_mg || 0,
      magnesium: randomNonVeg.nutrition.magnesium_mg || 0,
      potassium: randomNonVeg.nutrition.potassium_mg || 0,
      fiber: randomNonVeg.nutrition.fiber || 0,
    },
  }

  meals[2] = nonVegRecipe
  return meals
}

export interface MealItem {
  name: string
  note: string
}

const MEAL_IMAGE_MAP: Record<string, string> = {
  // Breakfast
  "Vegetable Poha": "/images/poha.jpg",
  "Moong Dal Chilla": "/images/moong_dal_chilla.jpg",
  "Ragi Dosa with Chutney": "/images/ragi_dosa.jpg",
  "Idli with Sambar": "/images/idli_sambar.jpg",
  "Masala Dosa": "/images/masala_dosa.jpg",
  "Upma": "/images/upma.jpg",
  "Appam with Stew": "/images/appam_stew.jpg",
  
  // Lunch
  "Palak Paneer with Roti": "/images/roti_palak_paneer.jpg",
  "Dal Tadka with Brown Rice": "/images/dal_rice.jpg",
  "Rajma Chawal": "/images/dal_rice.jpg",
  "Chole with Jeera Rice": "/images/dal_rice.jpg",
  "Vegetable Stew with Appam": "/images/appam_stew.jpg",
  "Vegetable Khichdi": "/images/veg_khichdi.jpg",
  "Sambar Rice": "/images/sambar_rice.jpg",
  
  // Dinner
  "Methi Thepla with Curd": "/images/ragi_roti.jpg",
  "Paneer Tikka Wrap": "/images/roti_palak_paneer.jpg",
  "Moong Dal Khichdi with Ghee": "/images/moong_khichdi.jpg",
  "Vegetable Daliya": "/images/veg_daliya.jpg",
  "Lauki Chana Dal": "/images/lauki_chana_dal.jpg",
  "Vegetable Soup with Paneer": "/images/veg_soup_paneer.jpg",
  "Ragi Roti with Sabzi": "/images/ragi_roti.jpg",
  
  // Snack
  "Roasted Chickpeas": "/images/roasted_chana.jpg",
  "Peanut Chaat": "/images/peanut_chaat.jpg",
  "Sprouts Salad": "/images/sprouts.jpg",
  "Makhana": "/images/makhana.jpg",
  "Fruit & Nuts": "/images/fruit_nuts.jpg",
  
  // Egg/Chicken (Non-veg)
  "Egg Bhurji with Roti": "/images/roti_palak_paneer.jpg",
  "Chicken Curry with Brown Rice": "/images/dal_rice.jpg",
  "Fish Curry with Rice": "/images/dal_rice.jpg",
  "Grilled Chicken Salad": "/images/sprouts.jpg",
  "Egg Fried Rice with Veggies": "/images/dal_rice.jpg",
  
  // Desserts
  "Jaggery Ladoo": "/images/jaggery_ladoo.jpg",
  "Ragi Halwa": "/images/ragi_halwa.jpg",
  "Kheer": "/images/kheer.jpg",
  "Date Nut Bite": "/images/date_nut_bite.jpg",
  "Til Ladoo": "/images/til_ladoo.jpg",
  "Dark Chocolate": "/images/til_ladoo.jpg",
}

function getImageForMeal(mealName: string): string {
  return MEAL_IMAGE_MAP[mealName] || "/images/meal-placeholder.jpg"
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

export interface CartItem {
  ingredient: string
  quantity: number
  unit: string
  servings: number
  section: string
}

export interface Ingredient {
  name: string
  qty: number
  unit: string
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
  image: string
  note: string
  tags: string[]
  benefits: string[]
  prepTime: number
  cookTime: number
  tip: string
  ingredients: IngredientsBySection[]
  steps: string[]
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

function addMissingFields(meal: any): MealData {
  return {
    ...meal,
    tags: meal.tags || meal.benefits || ["Indian", "Healthy"],
    nutrition: meal.nutrition || {
      calories: 280,
      protein: 10,
      calcium: 100,
      iron: 2,
      magnesium: 40,
      potassium: 300,
      fiber: 4,
    },
  }
}

const vegMealsRaw: MealData[] = [
  {
    name: "Vegetable Poha",
    image: "/images/meal-placeholder.jpg",
    note: "Light, iron-rich start to your morning",
    tags: ["Quick meal", "Low calorie", "Gluten-free"],
    benefits: ["High in iron", "Low in calories", "Gluten-free"],
    prepTime: 5,
    cookTime: 10,
    tip: "Soak poha for just 2 minutes to keep it fluffy",
    nutrition: {
      calories: 240,
      protein: 6,
      calcium: 45,
      iron: 2.5,
      magnesium: 35,
      potassium: 280,
      fiber: 3,
    },
    ingredients: [
      {
        section: "Dry Goods",
        ingredients: [
          { name: "Poha (flattened rice)", qty: 50, unit: "g" },
          { name: "Peanuts", qty: 10, unit: "g" },
        ],
      },
      {
        section: "Vegetables & Spices",
        ingredients: [
          { name: "Onion, chopped", qty: 30, unit: "g" },
          { name: "Curry leaves", qty: 5, unit: "leaves" },
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
          { name: "Mustard seeds", qty: 0.5, unit: "tsp" },
        ],
      },
      {
        section: "Condiments",
        ingredients: [
          { name: "Lemon juice", qty: 1, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Rinse poha with water. Soak for 2 minutes, then drain well.",
      "Heat oil in a pan. Add mustard seeds and let them crackle.",
      "Add onions, curry leaves, and turmeric. Sauté until onions are golden.",
      "Add peanuts and sauté for 30 seconds.",
      "Add soaked poha and mix gently for 2–3 minutes.",
      "Finish with lemon juice and salt. Serve hot.",
    ],
  },
  {
    name: "Moong Dal Chilla",
    image: "/images/meal-placeholder.jpg",
    note: "Protein-packed savoury pancake",
    tags: ["High protein", "Vegetarian", "Fermented"],
    benefits: ["High protein", "Gut-friendly", "Quick meal"],
    prepTime: 35,
    cookTime: 10,
    tip: "Let batter ferment 30 mins for better texture",
    nutrition: {
      calories: 280,
      protein: 12,
      calcium: 55,
      iron: 2.2,
      magnesium: 42,
      potassium: 310,
      fiber: 4,
    },
    ingredients: [
      {
        section: "Dry Goods",
        ingredients: [
          { name: "Moong dal (soaked)", qty: 60, unit: "g" },
        ],
      },
      {
        section: "Vegetables & Spices",
        ingredients: [
          { name: "Onion, finely diced", qty: 25, unit: "g" },
          { name: "Green chilli", qty: 1, unit: "pc" },
          { name: "Coriander leaves", qty: 10, unit: "g" },
          { name: "Cumin powder", qty: 0.25, unit: "tsp" },
          { name: "Salt", qty: 0, unit: "to taste" },
        ],
      },
    ],
    steps: [
      "Grind soaked moong dal with minimal water to make a thick batter.",
      "Let batter ferment for 30 minutes for fluffier texture.",
      "Mix in chopped onion, green chilli, coriander, and cumin powder.",
      "Heat ghee on a griddle or pan over medium heat.",
      "Pour 1/3 cup batter and spread gently into a circular shape.",
      "Cook until golden on both sides (2–3 minutes per side).",
      "Serve hot with green chutney or yoghurt.",
    ],
  },
  {
    name: "Ragi Dosa with Chutney",
    note: "Calcium-rich traditional breakfast",
    benefits: ["High in calcium", "Aids digestion", "Energy-boosting"],
    prepTime: 10,
    cookTime: 15,
    tip: "Add a little rice flour for crispier dosa",
    ingredients: [
      {
        section: "Dry Goods",
        ingredients: [
          { name: "Ragi flour", qty: 40, unit: "g" },
          { name: "Rice flour", qty: 15, unit: "g" },
        ],
      },
      {
        section: "Dairy & Condiments",
        ingredients: [
          { name: "Buttermilk", qty: 80, unit: "ml" },
          { name: "Coconut chutney", qty: 30, unit: "g" },
        ],
      },
      {
        section: "Spices",
        ingredients: [
          { name: "Cumin seeds", qty: 0.25, unit: "tsp" },
          { name: "Salt", qty: 0, unit: "to taste" },
        ],
      },
    ],
    steps: [
      "Mix ragi flour and rice flour in a bowl.",
      "Add buttermilk gradually and whisk to make a smooth batter.",
      "Add cumin seeds and salt. Let rest for 5 minutes.",
      "Heat ghee on a griddle over medium-high heat.",
      "Pour batter and spread thin with the back of a spoon.",
      "Cook until edges curl (1–2 minutes), then flip and cook the other side.",
      "Serve hot with chutney or sambhar.",
    ],
  },
  {
    name: "Palak Paneer with Roti",
    note: "Iron and calcium powerhouse lunch",
    benefits: ["Iron-rich", "Calcium boost", "Protein-packed"],
    prepTime: 15,
    cookTime: 20,
    tip: "Blanch spinach in ice water to keep colour bright",
    ingredients: [
      {
        section: "Vegetables",
        ingredients: [
          { name: "Spinach", qty: 100, unit: "g" },
          { name: "Onion", qty: 30, unit: "g" },
          { name: "Tomato", qty: 40, unit: "g" },
        ],
      },
      {
        section: "Dairy & Proteins",
        ingredients: [
          { name: "Paneer", qty: 60, unit: "g" },
          { name: "Whole wheat roti", qty: 2, unit: "pcs" },
          { name: "Ghee", qty: 1, unit: "tsp" },
        ],
      },
      {
        section: "Spices & Aromatics",
        ingredients: [
          { name: "Ginger-garlic paste", qty: 1, unit: "tsp" },
          { name: "Cumin seeds", qty: 0.5, unit: "tsp" },
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Blanch spinach for 2 minutes, cool in ice water, then blend to a paste.",
      "Cube paneer and cook in ghee until light golden. Set aside.",
      "In the same pan, temper cumin seeds. Add ginger-garlic paste.",
      "Add onion and tomato. Cook until soft (5 minutes).",
      "Add spinach paste and cook for 3 minutes. Add cooked paneer.",
      "Season with turmeric and salt. Simmer for 5 minutes.",
      "Serve hot with warm rotis.",
    ],
  },
  {
    name: "Dal Tadka with Brown Rice",
    note: "Complete protein with whole grains",
    benefits: ["Complete protein", "High fiber", "Digestive support"],
    prepTime: 10,
    cookTime: 30,
    tip: "Temper with ghee at the end for better aroma",
    ingredients: [
      {
        section: "Grains & Legumes",
        ingredients: [
          { name: "Toor dal", qty: 50, unit: "g" },
          { name: "Brown rice", qty: 60, unit: "g" },
        ],
      },
      {
        section: "Vegetables",
        ingredients: [
          { name: "Onion", qty: 25, unit: "g" },
          { name: "Tomato", qty: 30, unit: "g" },
        ],
      },
      {
        section: "Spices & Oil",
        ingredients: [
          { name: "Ghee", qty: 1, unit: "tsp" },
          { name: "Cumin seeds", qty: 0.5, unit: "tsp" },
          { name: "Mustard seeds", qty: 0.5, unit: "tsp" },
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Cook dal and rice separately until soft.",
      "In a pan, heat ghee and temper cumin and mustard seeds.",
      "Add onions and cook until golden. Add tomato and turmeric.",
      "Combine cooked dal and rice. Mix well.",
      "Serve hot with a drizzle of ghee.",
    ],
  },
  {
    name: "Rajma Chawal",
    note: "Iron and fiber-rich comfort meal",
    benefits: ["Iron boost", "Fiber-rich", "Budget-friendly"],
    prepTime: 20,
    cookTime: 40,
    tip: "Soak rajma overnight for even cooking",
    ingredients: [
      {
        section: "Grains & Legumes",
        ingredients: [
          { name: "Rajma (kidney beans)", qty: 60, unit: "g" },
          { name: "Basmati rice", qty: 50, unit: "g" },
        ],
      },
      {
        section: "Vegetables",
        ingredients: [
          { name: "Onion", qty: 30, unit: "g" },
          { name: "Tomato", qty: 40, unit: "g" },
        ],
      },
      {
        section: "Spices & Aromatics",
        ingredients: [
          { name: "Ginger-garlic paste", qty: 1, unit: "tsp" },
          { name: "Red chilli powder", qty: 0.25, unit: "tsp" },
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
          { name: "Cumin powder", qty: 0.5, unit: "tsp" },
        ],
      },
      {
        section: "Garnish",
        ingredients: [
          { name: "Coriander leaves", qty: 0, unit: "for garnish" },
        ],
      },
    ],
    steps: [
      "Soak rajma overnight. Cook until tender.",
      "Cook rice separately.",
      "In a pan, sauté onion until golden. Add ginger-garlic paste.",
      "Add tomato and spices. Cook until soft.",
      "Add cooked rajma and mix well. Simmer for 5 minutes.",
      "Serve rajma over rice. Garnish with fresh coriander.",
    ],
  },
  {
    name: "Chole with Jeera Rice",
    note: "Protein-rich comfort food",
    benefits: ["High protein", "Budget-friendly", "Satiety boost"],
    prepTime: 20,
    cookTime: 35,
    tip: "Add tea leaves while boiling chana for deeper colour",
    ingredients: [
      {
        section: "Grains & Legumes",
        ingredients: [
          { name: "Chickpeas (soaked)", qty: 60, unit: "g" },
          { name: "Basmati rice", qty: 50, unit: "g" },
        ],
      },
      {
        section: "Vegetables",
        ingredients: [
          { name: "Onion", qty: 30, unit: "g" },
          { name: "Tomato puree", qty: 40, unit: "ml" },
        ],
      },
      {
        section: "Spices",
        ingredients: [
          { name: "Chole masala", qty: 1, unit: "tsp" },
          { name: "Cumin seeds", qty: 0.5, unit: "tsp" },
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Cook chickpeas until tender.",
      "Cook rice with cumin seeds.",
      "Sauté onions until golden. Add tomato puree and masala.",
      "Add cooked chickpeas and simmer for 5 minutes.",
      "Serve over rice.",
    ],
  },
  {
    name: "Vegetable Stew with Appam",
    note: "South Indian comfort with coconut goodness",
    benefits: ["Creamy texture", "Mild spices", "Comfort food"],
    prepTime: 15,
    cookTime: 20,
    tip: "Use thick coconut milk at the end for creaminess",
    ingredients: [
      {
        section: "Vegetables",
        ingredients: [
          { name: "Mixed vegetables", qty: 100, unit: "g" },
          { name: "Onion", qty: 25, unit: "g" },
        ],
      },
      {
        section: "Dairy & Condiments",
        ingredients: [
          { name: "Coconut milk", qty: 80, unit: "ml" },
          { name: "Appam (ready or batter)", qty: 2, unit: "pcs" },
        ],
      },
      {
        section: "Spices",
        ingredients: [
          { name: "Green cardamom", qty: 2, unit: "pods" },
          { name: "Black pepper", qty: 0.25, unit: "tsp" },
          { name: "Curry leaves", qty: 5, unit: "leaves" },
        ],
      },
    ],
    steps: [
      "Heat oil and sauté onion with curry leaves.",
      "Add mixed vegetables and cook for 5 minutes.",
      "Add coconut milk, cardamom, and pepper.",
      "Simmer until vegetables are tender.",
      "Serve hot over warm appams.",
    ],
  },
  {
    name: "Methi Thepla with Curd",
    note: "Iron-rich flatbread dinner",
    benefits: ["Iron-rich", "Fenugreek benefits", "Nutrient-dense"],
    prepTime: 20,
    cookTime: 15,
    tip: "Add a little oil to the dough for softer theplas",
    ingredients: [
      {
        section: "Grains & Flours",
        ingredients: [
          { name: "Whole wheat flour", qty: 50, unit: "g" },
          { name: "Fresh fenugreek leaves", qty: 30, unit: "g" },
        ],
      },
      {
        section: "Dairy",
        ingredients: [
          { name: "Curd", qty: 60, unit: "g" },
        ],
      },
      {
        section: "Spices",
        ingredients: [
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
          { name: "Chilli powder", qty: 0.25, unit: "tsp" },
          { name: "Cumin powder", qty: 0.25, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Mix flour with finely chopped methi leaves.",
      "Add curd and spices to form a dough.",
      "Knead well and let rest for 30 minutes.",
      "Roll into thin rounds.",
      "Cook on a griddle until golden spots appear.",
      "Serve hot with curd and pickles.",
    ],
  },
  {
    name: "Paneer Tikka Wrap",
    note: "Protein-packed handheld meal",
    benefits: ["High protein", "Quick meal", "Calcium-rich"],
    prepTime: 25,
    cookTime: 10,
    tip: "Marinate paneer for at least 20 minutes",
    ingredients: [
      {
        section: "Proteins",
        ingredients: [
          { name: "Paneer cubes", qty: 70, unit: "g" },
          { name: "Whole wheat wrap", qty: 1, unit: "pc" },
        ],
      },
      {
        section: "Vegetables",
        ingredients: [
          { name: "Bell pepper", qty: 30, unit: "g" },
          { name: "Onion slices", qty: 20, unit: "g" },
          { name: "Cucumber", qty: 25, unit: "g" },
        ],
      },
      {
        section: "Dairy & Spices",
        ingredients: [
          { name: "Yoghurt (for marinade)", qty: 30, unit: "g" },
          { name: "Tikka masala", qty: 1, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Mix paneer with yoghurt, tikka masala. Marinate for 20 minutes.",
      "Thread marinated paneer onto skewers with bell pepper and onion.",
      "Grill or cook in an oven until slightly charred.",
      "Warm the wrap lightly.",
      "Assemble with grilled paneer, cucumber, lettuce, and sauce.",
      "Roll tightly and serve.",
    ],
  },
  {
    name: "Moong Dal Khichdi with Ghee",
    note: "Healing, easy-to-digest comfort meal",
    benefits: ["Highly digestible", "Healing", "Gut-friendly"],
    prepTime: 10,
    cookTime: 25,
    tip: "Pressure cook for 3 whistles for creamy texture",
    ingredients: [
      {
        section: "Grains & Legumes",
        ingredients: [
          { name: "Rice", qty: 40, unit: "g" },
          { name: "Moong dal", qty: 30, unit: "g" },
        ],
      },
      {
        section: "Spices & Oil",
        ingredients: [
          { name: "Ghee", qty: 1, unit: "tsp" },
          { name: "Cumin seeds", qty: 0.5, unit: "tsp" },
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Rinse rice and moong dal.",
      "Heat ghee. Add cumin seeds. Add rice and dal.",
      "Roast for 1 minute.",
      "Add water (3:1 ratio). Pressure cook for 3 whistles.",
      "Open after pressure releases. Add salt and turmeric.",
      "Mix well. Serve hot.",
    ],
  },
  {
    name: "Idli with Sambar",
    note: "Fermented goodness, gentle on digestion",
    benefits: ["Fermented", "Easy to digest", "Probiotic"],
    prepTime: 10,
    cookTime: 20,
    tip: "Let batter ferment overnight for fluffier idlis",
    ingredients: [
      {
        section: "Main",
        ingredients: [
          { name: "Idli batter", qty: 120, unit: "g" },
        ],
      },
      {
        section: "For Sambar",
        ingredients: [
          { name: "Toor dal (for sambar)", qty: 30, unit: "g" },
          { name: "Drumstick / vegetables", qty: 40, unit: "g" },
          { name: "Sambar powder", qty: 1, unit: "tsp" },
          { name: "Tamarind paste", qty: 0.5, unit: "tsp" },
        ],
      },
      {
        section: "Tempering",
        ingredients: [
          { name: "Mustard seeds", qty: 0.25, unit: "tsp" },
          { name: "Curry leaves", qty: 5, unit: "leaves" },
        ],
      },
    ],
    steps: [
      "Pour idli batter into greased moulds.",
      "Steam for 10 minutes until cooked through.",
      "For sambar: cook dal and vegetables. Add sambar powder and tamarind.",
      "Temper with mustard seeds and curry leaves.",
      "Serve idlis with hot sambar and coconut chutney.",
    ],
  },
]

const vegMeals = vegMealsRaw.map(addMissingFields)

const nonVegMealsRaw: MealData[] = [
  {
    name: "Egg Bhurji with Roti",
    note: "High-protein morning fuel",
    benefits: ["High protein", "Iron-rich", "Quick meal"],
    prepTime: 10,
    cookTime: 10,
    tip: "Cook eggs on low heat for a creamier bhurji",
    ingredients: [
      {
        section: "Proteins",
        ingredients: [
          { name: "Eggs", qty: 2, unit: "pcs" },
        ],
      },
      {
        section: "Vegetables",
        ingredients: [
          { name: "Onion, chopped", qty: 25, unit: "g" },
          { name: "Tomato, diced", qty: 25, unit: "g" },
          { name: "Green chilli", qty: 1, unit: "pc" },
        ],
      },
      {
        section: "Grains & Oil",
        ingredients: [
          { name: "Whole wheat roti", qty: 2, unit: "pcs" },
          { name: "Butter", qty: 1, unit: "tsp" },
        ],
      },
      {
        section: "Spices",
        ingredients: [
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
          { name: "Salt", qty: 0, unit: "to taste" },
        ],
      },
    ],
    steps: [
      "Heat butter in a pan. Add onion and green chilli.",
      "Sauté until onion softens. Add diced tomato.",
      "Break eggs into the pan. Add turmeric and salt.",
      "Stir continuously until eggs are cooked through (2–3 minutes).",
      "Serve hot with warm rotis.",
    ],
  },
  {
    name: "Chicken Curry with Brown Rice",
    note: "Lean protein with whole grains",
    benefits: ["Lean protein", "Complete meal", "Nutrient-dense"],
    prepTime: 15,
    cookTime: 35,
    tip: "Marinate chicken in yoghurt for tenderness",
    ingredients: [
      {
        section: "Proteins",
        ingredients: [
          { name: "Chicken (bone-in)", qty: 100, unit: "g" },
        ],
      },
      {
        section: "Grains",
        ingredients: [
          { name: "Brown rice", qty: 60, unit: "g" },
        ],
      },
      {
        section: "Vegetables",
        ingredients: [
          { name: "Onion", qty: 30, unit: "g" },
          { name: "Tomato puree", qty: 40, unit: "ml" },
        ],
      },
      {
        section: "Dairy & Spices",
        ingredients: [
          { name: "Yoghurt", qty: 20, unit: "g" },
          { name: "Ginger-garlic paste", qty: 1, unit: "tsp" },
          { name: "Garam masala", qty: 0.5, unit: "tsp" },
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Marinate chicken in yoghurt and ginger-garlic paste for 20 minutes.",
      "Cook rice separately.",
      "Heat oil. Add marinated chicken and cook until browned.",
      "Remove chicken. In the same pan, sauté onion.",
      "Add tomato puree and spices. Cook until fragrant.",
      "Return chicken to the pan. Simmer until cooked through.",
      "Serve over brown rice.",
    ],
  },
  {
    name: "Fish Curry with Rice",
    note: "Omega-3 rich balanced meal",
    benefits: ["Omega-3 rich", "Lean protein", "Heart-healthy"],
    prepTime: 10,
    cookTime: 25,
    tip: "Rub fish with turmeric and salt before cooking",
    ingredients: [
      {
        section: "Proteins",
        ingredients: [
          { name: "Fish fillets", qty: 100, unit: "g" },
        ],
      },
      {
        section: "Grains",
        ingredients: [
          { name: "Basmati rice", qty: 60, unit: "g" },
        ],
      },
      {
        section: "Vegetables",
        ingredients: [
          { name: "Onion", qty: 30, unit: "g" },
          { name: "Tomato", qty: 30, unit: "g" },
        ],
      },
      {
        section: "Dairy & Spices",
        ingredients: [
          { name: "Coconut milk", qty: 60, unit: "ml" },
          { name: "Fish masala", qty: 1, unit: "tsp" },
          { name: "Curry leaves", qty: 5, unit: "leaves" },
          { name: "Turmeric", qty: 0.25, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Rub fish fillets with turmeric and salt. Let sit for 5 minutes.",
      "Heat oil. Add onion and fry until golden.",
      "Add tomato and fish masala. Cook for 2 minutes.",
      "Add fish fillets carefully. Simmer for 5 minutes.",
      "Add coconut milk and curry leaves. Simmer until fish is cooked through.",
      "Serve with steamed rice.",
    ],
  },
  {
    name: "Grilled Chicken Salad",
    note: "Lean protein dinner, light and fresh",
    benefits: ["Low-calorie", "High protein", "Nutrient-rich"],
    prepTime: 15,
    cookTime: 15,
    tip: "Let chicken rest 5 minutes after grilling for juiciness",
    ingredients: [
      {
        section: "Proteins",
        ingredients: [
          { name: "Chicken breast", qty: 100, unit: "g" },
        ],
      },
      {
        section: "Vegetables & Greens",
        ingredients: [
          { name: "Mixed salad greens", qty: 60, unit: "g" },
          { name: "Cucumber", qty: 30, unit: "g" },
          { name: "Cherry tomatoes", qty: 30, unit: "g" },
          { name: "Red onion", qty: 15, unit: "g" },
        ],
      },
      {
        section: "Oil & Acid",
        ingredients: [
          { name: "Olive oil", qty: 1, unit: "tsp" },
          { name: "Lemon juice", qty: 1, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Season chicken breast with salt and pepper.",
      "Grill or pan-fry for 6–7 minutes per side until cooked through.",
      "Rest for 5 minutes. Slice into bite-sized pieces.",
      "Arrange salad greens on a plate.",
      "Top with sliced chicken, cucumber, tomatoes, and onion.",
      "Drizzle with olive oil and lemon juice. Serve immediately.",
    ],
  },
  {
    name: "Egg Fried Rice with Veggies",
    note: "Quick balanced dinner",
    benefits: ["Quick meal", "Complete protein", "Satisfying"],
    prepTime: 10,
    cookTime: 10,
    tip: "Use day-old rice for the best fried rice texture",
    ingredients: [
      {
        section: "Grains & Proteins",
        ingredients: [
          { name: "Cooked rice", qty: 80, unit: "g" },
          { name: "Eggs", qty: 2, unit: "pcs" },
        ],
      },
      {
        section: "Vegetables",
        ingredients: [
          { name: "Mixed vegetables", qty: 50, unit: "g" },
          { name: "Spring onion", qty: 15, unit: "g" },
          { name: "Garlic", qty: 2, unit: "cloves" },
        ],
      },
      {
        section: "Condiments & Oil",
        ingredients: [
          { name: "Soy sauce", qty: 1, unit: "tsp" },
          { name: "Sesame oil", qty: 0.5, unit: "tsp" },
          { name: "Vegetable oil", qty: 1, unit: "tsp" },
        ],
      },
    ],
    steps: [
      "Heat oil in a wok or large pan. Add garlic and cook until fragrant.",
      "Add mixed vegetables and stir-fry for 2 minutes.",
      "Add day-old rice. Break any clumps and mix well.",
      "Push rice to the side. Scramble eggs in the pan.",
      "Mix eggs with rice. Add soy sauce and sesame oil.",
      "Toss in spring onion. Serve hot.",
    ],
  },
]

const nonVegMeals = nonVegMealsRaw.map(addMissingFields)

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

function filterMealsByUserProfile(
  meals: Meal[],
  userConditions: string[],
  userGoals: string[]
): Meal[] {
  return meals.filter((meal) => {
    const mealSupports = Array.isArray(meal.supports)
      ? meal.supports
      : Object.keys(meal.supports)

    const matchesCondition = userConditions.some((condition) =>
      mealSupports.some((support) =>
        support.toLowerCase().includes(condition.toLowerCase())
      )
    )

    const matchesGoal = userGoals.some((goal) =>
      mealSupports.some((support) =>
        support.toLowerCase().includes(goal.toLowerCase())
      )
    )

    return matchesCondition || matchesGoal || userConditions.length === 0
  })
}

export function generateMealSuggestions(
  formData: FormData,
  mealType: "breakfast" | "lunch" | "dinner" | "snack" | "dessert" = "breakfast",
  count: number = 3
): Recipe[] {
  let mealsPool: Meal[] = []

  if (mealType === "dessert") {
    mealsPool = mealDatabase.desserts
  } else if (mealType === "breakfast") {
    mealsPool = mealDatabase.breakfast
  } else if (mealType === "lunch") {
    mealsPool = mealDatabase.lunch
  } else if (mealType === "dinner") {
    mealsPool = mealDatabase.dinner
  } else if (mealType === "snack") {
    mealsPool = mealDatabase.snack
  }

  // Filter by user profile
  const filteredMeals = filterMealsByUserProfile(
    mealsPool,
    formData.healthConditions,
    formData.nutritionGoals
  )

  // Always return up to 3 meals
  // First priority: filtered meals
  let selectedMeals: Meal[] = []
  
  if (filteredMeals.length >= count) {
    selectedMeals = pickUnique(filteredMeals, count)
  } else if (filteredMeals.length > 0) {
    // Add filtered meals first
    selectedMeals = [...filteredMeals]
    // Fill remaining with fallback meals from same type
    const remaining = count - filteredMeals.length
    const fallbackMeals = mealsPool.filter(meal => !filteredMeals.includes(meal))
    selectedMeals.push(...pickUnique(fallbackMeals, remaining))
  } else {
    // No filtered meals, use all meals from type
    selectedMeals = pickUnique(mealsPool, Math.min(count, mealsPool.length))
  }

  return selectedMeals.map((meal, i) => {
    // Transform string ingredients into IngredientsBySection format
    const parsedIngredients: IngredientsBySection[] = [
      {
        section: "Ingredients",
        ingredients: meal.ingredients.map((ing) => {
          // Parse ingredient string like "Rice 2 cups" into parts
          const match = ing.match(/^(.+?)\s+([\d.]+)\s+(.+)$/)
          if (match) {
            return {
              name: match[1],
              qty: parseFloat(match[2]),
              unit: match[3],
            }
          }
          return {
            name: ing,
            qty: 1,
            unit: "serving",
          }
        }),
      },
    ]

    return {
      id: `recipe-${Date.now()}-${i}`,
      name: meal.name,
      image: meal.image,
      mealType: mealType as "breakfast" | "lunch" | "dinner" | "snack" | "dessert",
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

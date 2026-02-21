export interface MealNutrition {
  calories: number
  protein_g?: number
  carbs_g?: number
  fat_g?: number
  iron_mg?: number
  calcium_mg?: number
  magnesium_mg?: number
  potassium_mg?: number
  fiber?: number
}

export interface Meal {
  id: string
  name: string
  image: string
  description: string
  nutrition: MealNutrition
  tags: string[]
  supports: string[] | Record<string, string>
  ingredients: string[]
  steps: string[]
  diet?: "veg" | "non-veg" // Add diet field
}

export interface MealDatabase {
  breakfast: Meal[]
  lunch: Meal[]
  dinner: Meal[]
  snack: Meal[]
  desserts: Meal[]
}

export const mealDatabase: MealDatabase = {
  breakfast: [
    {
      id: "idli_sambar",
      name: "Idli with Sambar",
      image: "/images/idli_sambar.jpg",
      description: "Steamed fermented rice cakes with lentil vegetable stew",
      nutrition: {
        calories: 280,
        protein_g: 10,
        carbs_g: 45,
        fat_g: 6,
        iron_mg: 2.5,
        calcium_mg: 80,
        magnesium_mg: 45,
        potassium_mg: 220,
      },
      tags: ["Fermented", "Gut-friendly", "Light"],
      supports: ["PCOS", "Weight loss", "Digestion"],
      ingredients: [
        "Rice 2 cups",
        "Urad Dal 1 cup",
        "Salt 1 tsp",
        "Fenugreek seeds 0.5 tsp",
      ],
      steps: [
        "Soak rice and urad dal separately for 4 hours",
        "Grind to smooth batter, let ferment overnight",
        "Pour into oiled idli molds and steam for 10 minutes",
        "Serve hot with sambar and chutney",
    ],
  ],
}

// Add diet field to all veg meals
const vegMeals = [
  ...mealDatabase.breakfast.map(m => ({ ...m, diet: "veg" as const })),
  ...mealDatabase.lunch.map(m => ({ ...m, diet: "veg" as const })),
  ...mealDatabase.dinner.map(m => ({ ...m, diet: "veg" as const })),
  ...mealDatabase.snack.map(m => ({ ...m, diet: "veg" as const })),
  ...mealDatabase.desserts.map(m => ({ ...m, diet: "veg" as const })),
]

// Add diet field to all non-veg meals
const nonVegMeals = NON_VEG_MEALS.map(m => ({ ...m, diet: "non-veg" as const }))

// UNIFIED DATASET: All meals (veg + non-veg)
export const ALL_MEALS = [...vegMeals, ...nonVegMeals]

// Non-veg meal dataset for users with non-veg diet preference
export const NON_VEG_MEALS: Meal[] = [
  {
    id: "masala_omelette",
    name: "Masala Omelette + 1 Phulka",
    image: "/images/masala_omelette.jpg",
    description: "Spiced omelette with whole wheat bread",
    nutrition: {
      calories: 280,
      protein_g: 14,
      carbs_g: 28,
      fat_g: 12,
      iron_mg: 2.1,
      calcium_mg: 40,
      magnesium_mg: 18,
      fiber: 3,
    },
    tags: ["Egg", "High protein"],
    supports: ["PCOS", "Anemia", "Energy boost"],
    ingredients: [
      "Eggs 2",
      "Onion 1 medium",
      "Tomato 1 medium",
      "Green chili 1",
      "Whole wheat flour 1 cup",
      "Salt to taste",
      "Oil 1 tbsp",
    ],
    steps: [
      "Beat eggs with salt and spices",
      "Heat oil in pan",
      "Pour beaten eggs and cook until fluffy",
      "Prepare phulka dough and roll thin",
      "Cook phulka on hot griddle until puffed",
      "Serve omelette with warm phulka",
    ],
  },
  {
    id: "egg_bhurji",
    name: "Egg Bhurji + Multigrain Toast",
    image: "/images/egg_bhurji.jpg",
    description: "Scrambled eggs with vegetables and toast",
    nutrition: {
      calories: 300,
      protein_g: 15,
      carbs_g: 32,
      fat_g: 11,
      iron_mg: 2.4,
      calcium_mg: 55,
      magnesium_mg: 20,
      fiber: 4,
    },
    tags: ["Egg", "High protein"],
    supports: ["PCOS", "Diabetes", "Blood sugar balance"],
    ingredients: [
      "Eggs 3",
      "Onion 1 medium",
      "Tomato 1 medium",
      "Bell pepper 0.5",
      "Multigrain bread 2 slices",
      "Butter 1 tbsp",
      "Salt and spices to taste",
    ],
    steps: [
      "Toast multigrain bread until crispy",
      "Heat butter in pan",
      "Add onions, tomatoes, and peppers",
      "Sauté until soft",
      "Add beaten eggs and scramble until cooked",
      "Serve with toasted bread",
    ],
  },
  {
    id: "chicken_daliya",
    name: "Chicken Vegetable Daliya",
    image: "/images/chicken_daliya.jpg",
    description: "Millet porridge with chicken and vegetables",
    nutrition: {
      calories: 320,
      protein_g: 20,
      carbs_g: 38,
      fat_g: 8,
      iron_mg: 1.9,
      calcium_mg: 45,
      magnesium_mg: 35,
      fiber: 5,
    },
    tags: ["Chicken", "High protein"],
    supports: ["PCOS", "Thyroid", "Gut friendly"],
    ingredients: [
      "Chicken breast 150g",
      "Barnyard millet 1 cup",
      "Carrot 1 medium",
      "Peas 0.5 cup",
      "Ginger-garlic paste 1 tbsp",
      "Turmeric 0.5 tsp",
      "Salt to taste",
      "Water 3 cups",
    ],
    steps: [
      "Dice chicken breast into small pieces",
      "Cook millet until 70% done",
      "Heat oil and sauté ginger-garlic paste",
      "Add chicken and cook until done",
      "Add vegetables and turmeric",
      "Mix with cooked millet and simmer",
      "Serve warm",
    ],
  },
  {
    id: "grilled_fish_rice",
    name: "Grilled Fish + Red Rice",
    image: "/images/grilled_fish.jpg",
    description: "Herb-grilled fish with red rice",
    nutrition: {
      calories: 340,
      protein_g: 22,
      carbs_g: 35,
      fat_g: 10,
      iron_mg: 1.3,
      calcium_mg: 60,
      magnesium_mg: 30,
      fiber: 3,
    },
    tags: ["Fish", "Omega-3 rich"],
    supports: ["PCOS", "Arthritis", "Anti-inflammatory"],
    ingredients: [
      "Fish fillet 180g",
      "Red rice 1 cup cooked",
      "Lemon 1",
      "Ginger chopped 1 tbsp",
      "Cilantro 2 tbsp",
      "Oil 1 tbsp",
      "Salt and pepper to taste",
    ],
    steps: [
      "Season fish with lemon, ginger, and salt",
      "Grill fish until cooked through",
      "Cook red rice separately",
      "Serve grilled fish with cooked rice",
      "Garnish with fresh cilantro",
    ],
  },
  {
    id: "chicken_khichdi",
    name: "Chicken Millet Khichdi",
    image: "/images/chicken_khichdi.jpg",
    description: "One-pot chicken and millet comfort meal",
    nutrition: {
      calories: 350,
      protein_g: 21,
      carbs_g: 40,
      fat_g: 9,
      iron_mg: 2.2,
      calcium_mg: 50,
      magnesium_mg: 40,
      fiber: 6,
    },
    tags: ["Chicken", "High protein"],
    supports: ["PCOS", "Thyroid", "Gut healing"],
    ingredients: [
      "Chicken breast 150g",
      "Foxtail millet 1 cup",
      "Carrot 1 medium",
      "Peas 0.5 cup",
      "Ginger 1 tbsp",
      "Turmeric 0.5 tsp",
      "Ghee 1 tbsp",
      "Water 2.5 cups",
      "Salt to taste",
    ],
    steps: [
      "Pressure cook millet until soft",
      "Cut chicken into pieces and cook separately",
      "Heat ghee and add ginger",
      "Add cooked chicken and spices",
      "Mix with cooked millet",
      "Add vegetables and cook for 2 minutes",
      "Serve warm and soft",
    ],
  },
  {
    id: "egg_curry",
    name: "Egg Curry + 1 Phulka",
    image: "/images/egg_curry.jpg",
    description: "Spiced egg curry with whole wheat bread",
    nutrition: {
      calories: 300,
      protein_g: 18,
      carbs_g: 26,
      fat_g: 12,
      iron_mg: 2.5,
      calcium_mg: 70,
      magnesium_mg: 28,
      fiber: 3,
    },
    tags: ["Egg", "Iron-rich"],
    supports: ["Anemia", "PCOS", "Energy boost"],
    ingredients: [
      "Boiled eggs 4",
      "Onion 1 large",
      "Tomato 2 medium",
      "Ginger-garlic paste 1 tbsp",
      "Turmeric 0.5 tsp",
      "Chili powder 0.5 tsp",
      "Yogurt 2 tbsp",
      "Oil 1.5 tbsp",
      "Whole wheat flour 1 cup",
    ],
    steps: [
      "Boil and halve eggs",
      "Heat oil and sauté onions",
      "Add ginger-garlic paste and tomatoes",
      "Add spices and cook until soft",
      "Add eggs and yogurt",
      "Simmer for 3-4 minutes",
      "Prepare and serve with phulka",
    ],
  },
  {
    id: "chicken_soup",
    name: "Chicken Soup (Light)",
    image: "/images/chicken_soup.jpg",
    description: "Light, healing chicken broth with vegetables",
    nutrition: {
      calories: 180,
      protein_g: 12,
      carbs_g: 12,
      fat_g: 5,
      iron_mg: 0.9,
      calcium_mg: 25,
      magnesium_mg: 12,
      fiber: 1,
    },
    tags: ["Chicken", "Light"],
    supports: ["General health", "Thyroid", "Recovery"],
    ingredients: [
      "Chicken breast 120g",
      "Carrot 1 medium",
      "Celery 2 stalks",
      "Onion 1 medium",
      "Ginger 0.5 tbsp",
      "Turmeric 0.25 tsp",
      "Water 3 cups",
      "Salt to taste",
    ],
    steps: [
      "Cut chicken into pieces",
      "Chop all vegetables",
      "Boil water with ginger and turmeric",
      "Add chicken and vegetables",
      "Simmer for 20-25 minutes",
      "Strain and serve hot",
    ],
  },
  {
    id: "fish_curry",
    name: "Fish Curry + Red Rice",
    image: "/images/fish_curry.jpg",
    description: "Traditional fish curry with red rice",
    nutrition: {
      calories: 360,
      protein_g: 23,
      carbs_g: 37,
      fat_g: 11,
      iron_mg: 1.4,
      calcium_mg: 65,
      magnesium_mg: 32,
      fiber: 3,
    },
    tags: ["Fish", "Omega-3 rich"],
    supports: ["PCOS", "Arthritis", "Hormone support"],
    ingredients: [
      "Fish fillet 180g",
      "Red rice 1 cup cooked",
      "Onion 1 large",
      "Tomato 2 medium",
      "Coconut milk 0.5 cup",
      "Ginger-garlic paste 1 tbsp",
      "Turmeric 0.5 tsp",
      "Chili powder 0.5 tsp",
      "Oil 1.5 tbsp",
    ],
    steps: [
      "Heat oil and sauté onions",
      "Add ginger-garlic paste and tomatoes",
      "Add turmeric and chili powder",
      "Add fish and cook covered for 5 minutes",
      "Add coconut milk and simmer",
      "Cook red rice separately",
      "Serve curry with rice",
    ],
  },
]

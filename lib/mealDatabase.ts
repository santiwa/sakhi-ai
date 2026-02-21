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
  diet?: "veg" | "non-veg"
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
    },
  ],
  lunch: [],
  dinner: [],
  snack: [],
  desserts: [],
}

// Non-veg meal dataset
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
    diet: "non-veg",
  },
]

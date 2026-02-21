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
      nutrition: { calories: 280, protein_g: 10, carbs_g: 45, fat_g: 6, iron_mg: 2.5, calcium_mg: 80, magnesium_mg: 45, potassium_mg: 220 },
      tags: ["Fermented", "Gut-friendly", "Light"],
      supports: ["PCOS", "Weight loss", "Digestion"],
      ingredients: ["Rice 2 cups", "Urad Dal 1 cup", "Salt 1 tsp", "Fenugreek seeds 0.5 tsp"],
      steps: ["Soak rice and urad dal for 4 hours", "Grind to smooth batter, ferment overnight", "Steam for 10 minutes", "Serve with sambar"],
      diet: "veg"
    },
    {
      id: "dosa_masala",
      name: "Masala Dosa",
      image: "/images/dosa_masala.jpg",
      description: "Crispy rice and lentil crepe with spiced potato filling",
      nutrition: { calories: 320, protein_g: 9, carbs_g: 48, fat_g: 10, iron_mg: 2.8, calcium_mg: 65 },
      tags: ["Crispy", "Traditional", "Savory"],
      supports: ["PCOS", "Energy boost"],
      ingredients: ["Rice flour 2 cups", "Urad dal flour 1 cup", "Potatoes 3", "Onions 1"],
      steps: ["Prepare fermented batter", "Heat griddle", "Pour and spread thin", "Fill and fold", "Serve hot"],
      diet: "veg"
    },
    {
      id: "poha_light",
      name: "Vegetable Poha",
      image: "/images/poha.jpg",
      description: "Flattened rice with peas, peanuts and light spices",
      nutrition: { calories: 250, protein_g: 7, carbs_g: 42, fat_g: 7, iron_mg: 2.2, fiber: 3 },
      tags: ["Light", "Quick", "Budget-friendly"],
      supports: ["Weight loss", "Energy boost"],
      ingredients: ["Poha 2 cups", "Peas 0.5 cup", "Peanuts 0.25 cup", "Onion 1"],
      steps: ["Rinse poha", "Heat oil", "Add vegetables", "Mix and cook", "Garnish with cilantro"],
      diet: "veg"
    }
  ],
  lunch: [
    {
      id: "roti_sabzi",
      name: "Roti with Vegetable Sabzi",
      image: "/images/roti_sabzi.jpg",
      description: "Whole wheat bread with spiced vegetable curry",
      nutrition: { calories: 320, protein_g: 11, carbs_g: 52, fat_g: 8, iron_mg: 2.5 },
      tags: ["Whole grain", "Traditional"],
      supports: ["PCOS", "Digestion"],
      ingredients: ["Whole wheat flour 2 cups", "Vegetables 2 cups", "Oil 2 tbsp"],
      steps: ["Make dough", "Prepare curry", "Roll and cook roti", "Serve together"],
      diet: "veg"
    },
    {
      id: "dal_rice",
      name: "Dal with Steamed Rice",
      image: "/images/dal_rice.jpg",
      description: "Lentil stew with tempered spices and rice",
      nutrition: { calories: 350, protein_g: 13, carbs_g: 58, fat_g: 6, iron_mg: 3.2 },
      tags: ["Comfort food", "Protein-rich"],
      supports: ["Anemia", "Digestion"],
      ingredients: ["Moong dal 1 cup", "Rice 1.5 cups", "Turmeric 0.5 tsp"],
      steps: ["Pressure cook dal", "Cook rice", "Temper with ghee", "Combine and serve"],
      diet: "veg"
    },
    {
      id: "pulao_veg",
      name: "Vegetable Pulao",
      image: "/images/pulao.jpg",
      description: "Fragrant rice cooked with vegetables and spices",
      nutrition: { calories: 380, protein_g: 8, carbs_g: 62, fat_g: 10, iron_mg: 2.1 },
      tags: ["Aromatic", "One-pot"],
      supports: ["PCOS", "Energy boost"],
      ingredients: ["Basmati rice 2 cups", "Vegetables 1.5 cups", "Spices 1 tbsp"],
      steps: ["Heat oil", "Add spices", "Add vegetables", "Add rice and water", "Cook covered"],
      diet: "veg"
    }
  ],
  dinner: [
    {
      id: "khichdi_comfort",
      name: "Moong Dal Khichdi",
      image: "/images/khichdi.jpg",
      description: "Comfort meal of lentils and rice with ghee tempering",
      nutrition: { calories: 340, protein_g: 12, carbs_g: 54, fat_g: 7, iron_mg: 2.4 },
      tags: ["Comfort", "Digestible", "Light"],
      supports: ["Digestion", "Thyroid"],
      ingredients: ["Moong dal 1 cup", "Rice 1 cup", "Ghee 2 tbsp"],
      steps: ["Pressure cook dal and rice", "Temper with ghee and spices", "Mix well", "Serve hot"],
      diet: "veg"
    },
    {
      id: "chilla_moong",
      name: "Moong Dal Chilla",
      image: "/images/chilla.jpg",
      description: "Savory pancakes made from lentil batter",
      nutrition: { calories: 280, protein_g: 14, carbs_g: 38, fat_g: 8, iron_mg: 2.8 },
      tags: ["High protein", "Vegetarian"],
      supports: ["PCOS", "Muscle building"],
      ingredients: ["Moong dal 1.5 cups", "Onion 1", "Spices 1 tbsp"],
      steps: ["Soak and grind moong dal", "Add vegetables", "Cook on griddle", "Serve with chutney"],
      diet: "veg"
    },
    {
      id: "paratha_sabzi",
      name: "Vegetable Paratha",
      image: "/images/paratha.jpg",
      description: "Layered whole wheat bread filled with vegetables",
      nutrition: { calories: 360, protein_g: 10, carbs_g: 50, fat_g: 13, iron_mg: 2.2 },
      tags: ["Whole grain", "Filling"],
      supports: ["Energy boost", "Satiety"],
      ingredients: ["Whole wheat flour 2 cups", "Vegetables 1 cup", "Ghee 3 tbsp"],
      steps: ["Make dough", "Prepare filling", "Roll layered", "Cook on griddle", "Serve hot"],
      diet: "veg"
    }
  ],
  snack: [
    {
      id: "chikhalwali_snack",
      name: "Roasted Chikhalwali",
      image: "/images/chikhalwali.jpg",
      description: "Roasted gram snack with mild spices",
      nutrition: { calories: 150, protein_g: 6, carbs_g: 18, fat_g: 5, iron_mg: 1.5 },
      tags: ["Quick", "Crunchy"],
      supports: ["Energy boost", "Snacking"],
      ingredients: ["Roasted gram 1 cup", "Oil 1 tbsp", "Spices"],
      steps: ["Roast chickpeas", "Season with spices", "Mix", "Enjoy"],
      diet: "veg"
    },
    {
      id: "idli_evening",
      name: "Idli with Chutney",
      image: "/images/idli_chutney.jpg",
      description: "Soft steamed cakes with coconut chutney",
      nutrition: { calories: 140, protein_g: 5, carbs_g: 22, fat_g: 3, iron_mg: 1.2 },
      tags: ["Light", "Traditional"],
      supports: ["Digestion", "Quick snack"],
      ingredients: ["Rice flour 1 cup", "Urad flour 0.5 cup"],
      steps: ["Make batter", "Steam", "Serve with chutney"],
      diet: "veg"
    },
    {
      id: "nuts_trail",
      name: "Mixed Nuts & Seeds",
      image: "/images/nuts.jpg",
      description: "Almonds, walnuts, and pumpkin seeds mix",
      nutrition: { calories: 200, protein_g: 7, carbs_g: 12, fat_g: 15, iron_mg: 1.8 },
      tags: ["Healthy fats", "Energy"],
      supports: ["Brain health", "Energy boost"],
      ingredients: ["Almonds 30g", "Walnuts 20g", "Pumpkin seeds 15g"],
      steps: ["Mix nuts", "Store in container", "Enjoy as snack"],
      diet: "veg"
    }
  ],
  desserts: [
    {
      id: "kheer_milk",
      name: "Rice Kheer",
      image: "/images/kheer.jpg",
      description: "Creamy rice pudding with milk and cardamom",
      nutrition: { calories: 280, protein_g: 8, carbs_g: 42, fat_g: 9, iron_mg: 0.8, calcium_mg: 240 },
      tags: ["Creamy", "Traditional"],
      supports: ["Calcium boost", "Satiety"],
      ingredients: ["Basmati rice 0.5 cup", "Milk 2 cups", "Cardamom 4"],
      steps: ["Cook rice in milk", "Add condensed milk", "Cook until thick", "Serve chilled"],
      diet: "veg"
    },
    {
      id: "laddu_date",
      name: "Date & Walnut Laddu",
      image: "/images/laddu.jpg",
      description: "No-cook energy balls with dates and nuts",
      nutrition: { calories: 220, protein_g: 5, carbs_g: 28, fat_g: 11, iron_mg: 1.5 },
      tags: ["No-cook", "Energy balls"],
      supports: ["Energy boost", "Iron"],
      ingredients: ["Dates 1 cup", "Walnuts 0.5 cup"],
      steps: ["Blend dates and walnuts", "Roll into balls", "Refrigerate", "Enjoy"],
      diet: "veg"
    },
    {
      id: "halwa_carrot",
      name: "Carrot Halwa",
      image: "/images/halwa.jpg",
      description: "Traditional grated carrot dessert with ghee",
      nutrition: { calories: 320, protein_g: 6, carbs_g: 42, fat_g: 14, iron_mg: 1.2, calcium_mg: 80 },
      tags: ["Warm", "Traditional"],
      supports: ["Vitamin A", "Comfort food"],
      ingredients: ["Carrots 4", "Ghee 4 tbsp", "Milk 1 cup"],
      steps: ["Grate carrots", "Cook in ghee", "Add milk", "Cook until thick", "Serve hot"],
      diet: "veg"
    }
  ]
}

export const NON_VEG_MEALS: Meal[] = [
  {
    id: "masala_omelette",
    name: "Masala Omelette + Phulka",
    image: "/images/masala_omelette_with_roti.jpg",
    description: "Spiced omelette with whole wheat bread",
    nutrition: { calories: 280, protein_g: 14, carbs_g: 28, fat_g: 12, iron_mg: 2.1, calcium_mg: 40 },
    tags: ["Egg", "High protein"],
    supports: ["PCOS", "Anemia", "Energy boost"],
    ingredients: ["Eggs 2", "Onion 1 medium", "Whole wheat flour 1 cup"],
    steps: ["Beat eggs", "Heat oil", "Cook omelette", "Prepare phulka", "Serve together"],
    diet: "non-veg"
  },
  {
    id: "egg_bhurji",
    name: "Egg Bhurji + Toast",
    image: "/images/egg_bhurji_with_toast.jpg",
    description: "Scrambled eggs with vegetables and toast",
    nutrition: { calories: 300, protein_g: 15, carbs_g: 32, fat_g: 11, iron_mg: 2.4 },
    tags: ["Egg", "High protein"],
    supports: ["PCOS", "Diabetes", "Blood sugar"],
    ingredients: ["Eggs 3", "Onion 1 medium", "Toast 2 slices"],
    steps: ["Sauté vegetables", "Scramble eggs", "Toast bread", "Serve together"],
    diet: "non-veg"
  },
  {
    id: "chicken_daliya",
    name: "Chicken Vegetable Daliya",
    image: "/images/chicken_daliya.jpg",
    description: "Millet porridge with chicken and vegetables",
    nutrition: { calories: 320, protein_g: 20, carbs_g: 38, fat_g: 8, iron_mg: 1.9 },
    tags: ["Chicken", "High protein"],
    supports: ["PCOS", "Thyroid", "Gut friendly"],
    ingredients: ["Chicken breast 150g", "Barnyard millet 1 cup", "Vegetables 1 cup"],
    steps: ["Cook millet", "Cook chicken", "Mix vegetables", "Combine all", "Serve warm"],
    diet: "non-veg"
  },
  {
    id: "grilled_fish",
    name: "Grilled Fish + Red Rice",
    image: "/images/grilled_fish.jpg",
    description: "Herb-grilled fish with red rice",
    nutrition: { calories: 340, protein_g: 22, carbs_g: 35, fat_g: 10, iron_mg: 1.3 },
    tags: ["Fish", "Omega-3 rich"],
    supports: ["PCOS", "Arthritis", "Anti-inflammatory"],
    ingredients: ["Fish fillet 180g", "Red rice 1 cup", "Lemon 1"],
    steps: ["Season fish", "Grill 5-7 min", "Cook rice", "Serve together"],
    diet: "non-veg"
  },
  {
    id: "chicken_soup",
    name: "Chicken Soup",
    image: "/images/chicken_soup.jpg",
    description: "Light, healing chicken broth with vegetables",
    nutrition: { calories: 180, protein_g: 12, carbs_g: 12, fat_g: 5, iron_mg: 0.9 },
    tags: ["Chicken", "Light"],
    supports: ["Recovery", "General health"],
    ingredients: ["Chicken 120g", "Vegetables 1 cup", "Water 3 cups"],
    steps: ["Boil water", "Add chicken", "Add vegetables", "Simmer 20 min", "Serve hot"],
    diet: "non-veg"
  },
  {
    id: "egg_curry",
    name: "Egg Curry + Phulka",
    image: "/images/egg_curry_with_phulka.jpg",
    description: "Spiced egg curry with whole wheat bread",
    nutrition: { calories: 300, protein_g: 18, carbs_g: 26, fat_g: 12, iron_mg: 2.5 },
    tags: ["Egg", "Iron-rich"],
    supports: ["Anemia", "PCOS", "Energy boost"],
    ingredients: ["Boiled eggs 4", "Onion 1 large", "Phulka dough 1 cup"],
    steps: ["Boil eggs", "Make curry", "Cook phulka", "Serve together"],
    diet: "non-veg"
  }
]

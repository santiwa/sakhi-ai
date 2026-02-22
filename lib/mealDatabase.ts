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
    id: "masala_omelette_roti",
    name: "Masala Omelette with 1 Roti",
    image: "/meals/nonveg/masala-omelette-with-roti.jpg",
    description: "Spiced omelette with fresh vegetables and whole wheat roti",
    nutrition: { calories: 280, protein_g: 14, carbs_g: 28, fat_g: 12, iron_mg: 2.1, calcium_mg: 40, magnesium_mg: 18, fiber: 3 },
    tags: ["Egg", "High protein"],
    supports: ["PCOS", "Anemia", "Energy boost"],
    ingredients: [
      "Eggs 2",
      "Onion 1 medium",
      "Tomato 1 medium",
      "Green chili 1",
      "Whole wheat flour 1 cup",
      "Oil 1 tbsp",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 10 min | Cook time: 15 min",
      "Beat 2 eggs with salt and spices",
      "Heat oil in pan, sauté onions and tomatoes (2 min)",
      "Pour beaten eggs, cook until edges set (3 min)",
      "Fold and serve hot",
      "Prepare roti dough, roll and cook on griddle (3 min per roti)",
      "Serve omelette with warm roti"
    ],
    diet: "non-veg"
  },
  {
    id: "egg_curry_dosa",
    name: "Egg Curry with Dosa",
    image: "/meals/nonveg/egg-curry-with-dosa.jpg",
    description: "Creamy spiced egg curry served with crispy rice crepe",
    nutrition: { calories: 320, protein_g: 18, carbs_g: 38, fat_g: 10, iron_mg: 2.8, calcium_mg: 60, magnesium_mg: 25, fiber: 2 },
    tags: ["Egg", "Iron-rich", "Traditional"],
    supports: ["Anemia", "PCOS", "Iron deficiency"],
    ingredients: [
      "Boiled eggs 4",
      "Onion 1 large",
      "Tomato 2 medium",
      "Yogurt 2 tbsp",
      "Ginger-garlic paste 1 tbsp",
      "Turmeric 0.5 tsp",
      "Chili powder 0.5 tsp",
      "Oil 1.5 tbsp",
      "Dosa batter 1 cup"
    ],
    steps: [
      "Prep time: 15 min | Cook time: 25 min",
      "Boil and halve 4 eggs",
      "Heat oil, sauté ginger-garlic paste (1 min)",
      "Add onions and tomatoes, cook until soft (5 min)",
      "Add turmeric and chili powder",
      "Add eggs and yogurt, simmer 3-4 min",
      "Prepare dosa: heat griddle, spread batter thin, cook until golden (3 min per side)",
      "Serve curry with hot dosa"
    ],
    diet: "non-veg"
  },
  {
    id: "chicken_tikka_roti",
    name: "Chicken Tikka with Roti",
    image: "/meals/nonveg/grilled-chicken-with-roti.jpg",
    description: "Marinated grilled chicken served with whole wheat roti",
    nutrition: { calories: 300, protein_g: 22, carbs_g: 26, fat_g: 10, iron_mg: 1.8, calcium_mg: 35, magnesium_mg: 20, fiber: 3 },
    tags: ["Chicken", "High protein"],
    supports: ["Muscle recovery", "PCOS", "Energy"],
    ingredients: [
      "Chicken breast 180g",
      "Yogurt 3 tbsp",
      "Ginger-garlic paste 1 tbsp",
      "Lemon juice 2 tbsp",
      "Chili powder 0.5 tsp",
      "Turmeric 0.5 tsp",
      "Oil 1 tbsp",
      "Whole wheat flour 1 cup",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 20 min (+ 15 min marinating) | Cook time: 12 min",
      "Marinate chicken in yogurt, ginger-garlic, lemon, spices for 15 min",
      "Grill on skewers 6-7 min, turning halfway",
      "Prepare roti: knead dough, roll thin, cook on griddle 2-3 min per roti",
      "Serve grilled chicken with warm roti"
    ],
    diet: "non-veg"
  },
  {
    id: "fish_biryani",
    name: "Fish Biryani",
    image: "/meals/nonveg/fish-biryani.jpg",
    description: "Fragrant basmati rice cooked with fish and aromatic spices",
    nutrition: { calories: 360, protein_g: 24, carbs_g: 40, fat_g: 11, iron_mg: 1.5, calcium_mg: 70, magnesium_mg: 35, fiber: 2 },
    tags: ["Fish", "Omega-3 rich"],
    supports: ["Heart health", "Brain function", "Inflammation"],
    ingredients: [
      "Fish fillet 200g",
      "Basmati rice 1.5 cups",
      "Onion 2 large",
      "Tomato 1 medium",
      "Ginger-garlic paste 1 tbsp",
      "Green chili 2",
      "Cilantro 2 tbsp",
      "Oil 2 tbsp",
      "Bay leaves 2",
      "Water 3 cups",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 15 min | Cook time: 30 min",
      "Soak rice 20 min. Cook until 70% done",
      "Heat oil, fry onions until golden (3 min)",
      "Add fish, ginger-garlic, tomato, cook 4 min",
      "Layer: rice → fish mixture → fried onions",
      "Cover and cook on medium heat 8-10 min",
      "Garnish with cilantro and serve"
    ],
    diet: "non-veg"
  },
  {
    id: "egg_bhurji_roti",
    name: "Egg Bhurji with Roti",
    image: "/meals/nonveg/egg-bhurji-with-roti.jpg",
    description: "Scrambled eggs with vegetables and spices, served with roti",
    nutrition: { calories: 290, protein_g: 16, carbs_g: 28, fat_g: 11, iron_mg: 2.3, calcium_mg: 45, magnesium_mg: 16, fiber: 3 },
    tags: ["Egg", "High protein"],
    supports: ["PCOS", "Muscle building", "Hormone balance"],
    ingredients: [
      "Eggs 3",
      "Onion 1 large",
      "Tomato 1 medium",
      "Bell pepper 0.5",
      "Green chili 1",
      "Cilantro 1 tbsp",
      "Oil 1 tbsp",
      "Whole wheat flour 1 cup",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 10 min | Cook time: 15 min",
      "Heat oil, sauté onions (2 min)",
      "Add tomatoes, peppers, chili, cook 2 min",
      "Add beaten eggs, scramble until cooked (3 min)",
      "Garnish with cilantro",
      "Prepare roti: roll thin dough, cook on griddle 2-3 min per roti",
      "Serve egg bhurji hot with roti"
    ],
    diet: "non-veg"
  },
  {
    id: "chicken_daliya",
    name: "Chicken Vegetable Daliya",
    image: "/meals/nonveg/chicken-daliya.jpg",
    description: "Millet porridge with tender chicken and vegetables",
    nutrition: { calories: 340, protein_g: 22, carbs_g: 40, fat_g: 8, iron_mg: 2.1, calcium_mg: 50, magnesium_mg: 40, fiber: 5 },
    tags: ["Chicken", "High protein", "Gut-friendly"],
    supports: ["PCOS", "Thyroid support", "Digestion"],
    ingredients: [
      "Chicken breast 150g",
      "Barnyard millet 1 cup",
      "Carrot 1 medium",
      "Peas 0.5 cup",
      "Ginger 0.5 tbsp",
      "Turmeric 0.5 tsp",
      "Oil 1 tbsp",
      "Water 3 cups",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 10 min | Cook time: 25 min",
      "Dice chicken breast into small pieces",
      "Rinse millet and vegetables",
      "Heat oil, add ginger and chicken, cook 4-5 min",
      "Add millet, turmeric, salt, and water",
      "Pressure cook for 3 whistles",
      "Add vegetables, stir well, simmer 2 min",
      "Serve warm and soft"
    ],
    diet: "non-veg"
  },
  {
    id: "grilled_fish_red_rice",
    name: "Grilled Fish with Red Rice",
    image: "/meals/nonveg/grilled-fish-with-red-rice.jpg",
    description: "Herb-grilled fish fillet with nutrient-rich red rice",
    nutrition: { calories: 350, protein_g: 24, carbs_g: 38, fat_g: 10, iron_mg: 1.6, calcium_mg: 65, magnesium_mg: 32, fiber: 3 },
    tags: ["Fish", "Omega-3 rich"],
    supports: ["Anti-inflammatory", "Heart health", "PCOS"],
    ingredients: [
      "Fish fillet 200g",
      "Red rice 1.5 cups",
      "Lemon 1",
      "Ginger 0.5 tbsp",
      "Oil 1 tbsp",
      "Salt and pepper to taste",
      "Water 3 cups",
      "Fresh herbs for garnish"
    ],
    steps: [
      "Prep time: 10 min | Cook time: 20 min",
      "Season fish with lemon, ginger, salt, pepper",
      "Grill on medium heat 6-7 min, turning once",
      "Cook red rice separately in water until fluffy (18 min)",
      "Plate rice and top with grilled fish",
      "Garnish with fresh herbs and lemon",
      "Serve immediately"
    ],
    diet: "non-veg"
  },
  {
    id: "chicken_millet_khichdi",
    name: "Chicken Millet Khichdi",
    image: "/meals/nonveg/chicken-millet-khichdi.jpg",
    description: "One-pot comfort meal of millet, chicken, and ghee tempering",
    nutrition: { calories: 360, protein_g: 24, carbs_g: 42, fat_g: 9, iron_mg: 2.3, calcium_mg: 55, magnesium_mg: 42, fiber: 6 },
    tags: ["Chicken", "Comfort food", "Digestible"],
    supports: ["Thyroid support", "Gut healing", "Sustained energy"],
    ingredients: [
      "Chicken breast 150g",
      "Foxtail millet 1 cup",
      "Moong dal 0.25 cup",
      "Carrot 1 medium",
      "Peas 0.5 cup",
      "Ginger 0.5 tbsp",
      "Ghee 1.5 tbsp",
      "Cumin 0.5 tsp",
      "Turmeric 0.5 tsp",
      "Water 2.5 cups",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 12 min | Cook time: 25 min",
      "Cut chicken into bite-sized pieces",
      "Wash millet and moong dal together",
      "Heat ghee, add cumin and chicken, cook 5 min",
      "Add millet, dal, turmeric, salt, water",
      "Pressure cook 3 whistles (8-10 min)",
      "Add vegetables, stir, simmer 2 min",
      "Serve warm with ghee dollop"
    ],
    diet: "non-veg"
  },
  {
    id: "egg_curry_roti",
    name: "Egg Curry with 1 Roti",
    image: "/meals/nonveg/egg-curry-with-roti.jpg",
    description: "Rich and creamy egg curry with aromatic spices and roti",
    nutrition: { calories: 310, protein_g: 18, carbs_g: 28, fat_g: 12, iron_mg: 2.6, calcium_mg: 70, magnesium_mg: 22, fiber: 3 },
    tags: ["Egg", "Iron-rich"],
    supports: ["Anemia", "PCOS", "Energy boost"],
    ingredients: [
      "Boiled eggs 4",
      "Onion 1 large",
      "Tomato 2 medium",
      "Ginger-garlic paste 1 tbsp",
      "Coconut milk 0.25 cup",
      "Turmeric 0.5 tsp",
      "Chili powder 0.5 tsp",
      "Oil 1.5 tbsp",
      "Whole wheat flour 1 cup",
      "Cilantro for garnish"
    ],
    steps: [
      "Prep time: 15 min | Cook time: 20 min",
      "Boil and halve 4 eggs",
      "Heat oil, sauté ginger-garlic (1 min)",
      "Add onions, cook until golden (4 min)",
      "Add tomatoes, turmeric, chili, cook 3 min",
      "Add eggs and coconut milk, simmer 4-5 min",
      "Prepare roti: cook on griddle 2-3 min per piece",
      "Serve curry garnished with cilantro and roti"
    ],
    diet: "non-veg"
  },
  {
    id: "chicken_soup",
    name: "Chicken Soup",
    image: "/meals/nonveg/chicken-soup.jpg",
    description: "Light and healing chicken broth with vegetables and ginger",
    nutrition: { calories: 180, protein_g: 14, carbs_g: 12, fat_g: 5, iron_mg: 1.1, calcium_mg: 30, magnesium_mg: 15, fiber: 1 },
    tags: ["Chicken", "Light", "Healing"],
    supports: ["Recovery", "Thyroid support", "General wellness"],
    ingredients: [
      "Chicken breast 120g",
      "Carrot 1 medium",
      "Celery 2 stalks",
      "Onion 1 medium",
      "Ginger 0.5 tbsp",
      "Turmeric 0.25 tsp",
      "Black pepper 0.25 tsp",
      "Water 3 cups",
      "Salt to taste",
      "Cilantro for garnish"
    ],
    steps: [
      "Prep time: 10 min | Cook time: 20 min",
      "Cut chicken into pieces",
      "Chop all vegetables",
      "Boil water with ginger and turmeric (1 min)",
      "Add chicken and vegetables",
      "Simmer gently 15-18 min until chicken is tender",
      "Season with salt and pepper",
      "Serve hot, garnished with fresh cilantro"
    ],
    diet: "non-veg"
  },
  {
    id: "fish_curry_red_rice",
    name: "Fish Curry with Red Rice",
    image: "/meals/nonveg/fish-curry.jpg",
    description: "Traditional spiced fish curry with coconut gravy and red rice",
    nutrition: { calories: 370, protein_g: 26, carbs_g: 40, fat_g: 11, iron_mg: 1.8, calcium_mg: 75, magnesium_mg: 38, fiber: 3 },
    tags: ["Fish", "Omega-3 rich"],
    supports: ["Anti-inflammatory", "Heart health", "Joint support"],
    ingredients: [
      "Fish fillet 200g",
      "Red rice 1.5 cups",
      "Onion 1 large",
      "Tomato 2 medium",
      "Coconut milk 0.5 cup",
      "Ginger-garlic paste 1 tbsp",
      "Turmeric 0.5 tsp",
      "Chili powder 0.5 tsp",
      "Oil 1.5 tbsp",
      "Water 3 cups",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 15 min | Cook time: 25 min",
      "Heat oil, sauté onions until golden (3 min)",
      "Add ginger-garlic paste, tomatoes, cook 3 min",
      "Add turmeric, chili powder, fish pieces",
      "Cook fish gently 4-5 min, add coconut milk",
      "Simmer curry 5-6 min",
      "Cook red rice separately until fluffy (18 min)",
      "Serve fish curry over warm red rice"
    ],
    diet: "non-veg"
  },
  {
    id: "chicken_biryani",
    name: "Chicken Biryani",
    image: "/meals/nonveg/chicken-biryani.jpg",
    description: "Fragrant basmati rice layered with marinated chicken and spices",
    nutrition: { calories: 380, protein_g: 25, carbs_g: 42, fat_g: 12, iron_mg: 1.9, calcium_mg: 60, magnesium_mg: 38, fiber: 2 },
    tags: ["Chicken", "Aromatic", "Traditional"],
    supports: ["Energy boost", "Satiety", "Muscle support"],
    ingredients: [
      "Chicken breast 180g",
      "Basmati rice 1.5 cups",
      "Yogurt 3 tbsp",
      "Onion 2 large",
      "Ginger-garlic paste 1 tbsp",
      "Chili powder 0.5 tsp",
      "Turmeric 0.5 tsp",
      "Bay leaves 2",
      "Cilantro 2 tbsp",
      "Oil 2 tbsp",
      "Water 3 cups",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 20 min | Cook time: 30 min",
      "Marinate chicken in yogurt, ginger-garlic, spices 15 min",
      "Soak rice, cook 70% done (10 min)",
      "Heat oil, fry onions until golden (3 min)",
      "Layer: rice → marinated chicken → fried onions → cilantro",
      "Cover and cook on medium heat 12-15 min",
      "Fluff with fork, serve hot"
    ],
    diet: "non-veg"
  },
  {
    id: "chicken_fried_rice",
    name: "Chicken Fried Rice",
    image: "/meals/nonveg/chicken-fried-rice.jpg",
    description: "Stir-fried rice with diced chicken and colorful vegetables",
    nutrition: { calories: 340, protein_g: 22, carbs_g: 42, fat_g: 9, iron_mg: 1.5, calcium_mg: 40, magnesium_mg: 28, fiber: 2 },
    tags: ["Chicken", "Quick", "One-pan"],
    supports: ["Energy boost", "Quick meal"],
    ingredients: [
      "Cooked rice 1.5 cups",
      "Chicken breast 150g",
      "Carrot 0.5",
      "Peas 0.5 cup",
      "Onion 1 small",
      "Green chili 1",
      "Soy sauce 1 tbsp",
      "Oil 1.5 tbsp",
      "Ginger 0.5 tbsp",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 10 min | Cook time: 12 min",
      "Dice chicken and vegetables finely",
      "Heat oil in wok or large pan",
      "Add chicken and cook 3-4 min",
      "Add vegetables, stir-fry 2 min",
      "Add cooked rice, soy sauce, ginger",
      "Toss continuously 3-4 min until heated through",
      "Serve hot"
    ],
    diet: "non-veg"
  },
  {
    id: "egg_fried_rice",
    name: "Egg Fried Rice",
    image: "/meals/nonveg/egg-fried-rice.jpg",
    description: "Light stir-fried rice with scrambled eggs and vegetables",
    nutrition: { calories: 300, protein_g: 14, carbs_g: 40, fat_g: 9, iron_mg: 2.1, calcium_mg: 45, magnesium_mg: 24, fiber: 2 },
    tags: ["Egg", "Quick", "One-pan"],
    supports: ["Energy boost", "Protein intake", "Quick meal"],
    ingredients: [
      "Cooked rice 1.5 cups",
      "Eggs 3",
      "Carrot 0.5",
      "Peas 0.5 cup",
      "Onion 1 small",
      "Green chili 1",
      "Soy sauce 0.5 tbsp",
      "Oil 1.5 tbsp",
      "Ginger 0.5 tbsp",
      "Salt to taste"
    ],
    steps: [
      "Prep time: 10 min | Cook time: 10 min",
      "Beat 3 eggs with salt",
      "Heat oil, scramble eggs until cooked, remove",
      "Add vegetables, stir-fry 2 min",
      "Add rice and soy sauce, toss well",
      "Add cooked eggs back, mix gently",
      "Cook 2-3 min until heated through",
      "Serve immediately"
    ],
    diet: "non-veg"
  }
]

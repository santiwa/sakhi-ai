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
      nutrition: { calories: 280, protein_g: 10, carbs_g: 45, fat_g: 6, iron_mg: 2.5, calcium_mg: 80, magnesium_mg: 45, potassium_mg: 220, fiber: 4 },
      tags: ["Fermented", "Gut-friendly", "Light"],
      supports: ["PCOS", "Weight loss", "Digestion"],
      ingredients: ["Rice 2 cups", "Urad Dal 1 cup", "Salt 1 tsp", "Fenugreek seeds 0.5 tsp"],
      steps: [
        "Soak rice and urad dal separately for 4 hours",
        "Grind soaked rice to smooth paste, then grind dal to fluffy batter",
        "Mix both batters with fenugreek seeds and salt",
        "Ferment batter in warm place for 8-10 hours until fluffy",
        "Fill idli molds with batter",
        "Steam for 8-10 minutes until cooked through",
        "Cool slightly and demold",
        "Serve hot with sambar and coconut chutney"
      ],
      prep_time: "10 min (+ overnight fermentation)",
      cook_time: "15 min",
      serving_size: "4 idlis",
      nutrition_notes: "Rich in probiotics, light carbs, easy digestion, low glycemic index",
      condition_support: "PCOS-friendly fermented meal, aids hormonal balance and gut health",
      hormone_benefit: "Supports digestion and nutrient absorption due to fermentation",
      condition_fit: ["PCOS", "Thyroid", "IBS"],
      diet: "veg"
    },
    {
      id: "dosa_masala",
      name: "Masala Dosa",
      image: "/images/dosa_masala.jpg",
      description: "Crispy rice and lentil crepe with spiced potato filling",
      nutrition: { calories: 320, protein_g: 9, carbs_g: 48, fat_g: 10, iron_mg: 2.8, calcium_mg: 65, magnesium_mg: 22, fiber: 3.5 },
      tags: ["Crispy", "Traditional", "Savory"],
      supports: ["PCOS", "Energy boost"],
      ingredients: ["Rice 1.5 cups", "Urad dal 0.5 cup", "Fenugreek seeds 0.25 tsp", "Potatoes 3 medium", "Onion 1", "Green chili 2", "Oil 3 tbsp", "Salt to taste"],
      steps: [
        "Soak rice and urad dal for 4 hours separately",
        "Grind rice to smooth paste",
        "Grind dal with fenugreek to fluffy texture",
        "Mix both batters, add salt, ferment 8-10 hours",
        "Boil potatoes and prepare filling with fried onions and chilies",
        "Heat griddle/tawa on high heat",
        "Pour batter and spread thin using water-soaked spoon",
        "Cook until golden and crispy edges, 2-3 minutes",
        "Flip carefully, cook other side for 1 minute",
        "Fold, place filling inside, serve with chutney and sambar"
      ],
      prep_time: "15 min (+ overnight fermentation)",
      cook_time: "20 min",
      serving_size: "2 dosas",
      nutrition_notes: "Fermented, moderate protein, satisfying carbs with potato fiber",
      condition_support: "Gluten-free, aids hormone balance with fermented culture",
      hormone_benefit: "Supports stable blood sugar with complex carbs and probiotics",
      condition_fit: ["PCOS", "Thyroid", "Gluten-sensitive"],
      diet: "veg"
    },
    {
      id: "poha_light",
      name: "Vegetable Poha",
      image: "/images/poha.jpg",
      description: "Flattened rice with peas, peanuts and light spices",
      nutrition: { calories: 250, protein_g: 7, carbs_g: 42, fat_g: 7, iron_mg: 2.2, calcium_mg: 35, magnesium_mg: 18, fiber: 3 },
      tags: ["Light", "Quick", "Budget-friendly"],
      supports: ["Weight loss", "Energy boost"],
      ingredients: ["Flattened rice (poha) 2 cups", "Peanuts 0.25 cup", "Peas 0.5 cup", "Onion 1 medium", "Green chili 1", "Oil 1 tbsp", "Mustard seeds 1 tsp", "Curry leaves 8", "Lemon 0.5", "Salt to taste"],
      steps: [
        "Rinse poha lightly with water and drain immediately",
        "Heat oil in large pan or wok",
        "Splutter mustard seeds until they pop",
        "Add curry leaves and roast briefly",
        "Add peanuts and roast for 1-2 minutes",
        "Add diced onion and green chili, sauté 2 minutes",
        "Add peas and cook 1-2 minutes",
        "Add drained poha and mix gently",
        "Add turmeric and salt, toss well",
        "Cook covered for 2 minutes on high heat",
        "Finish with fresh lemon juice and cilantro",
        "Serve immediately while warm"
      ],
      prep_time: "5 min",
      cook_time: "12 min",
      serving_size: "1 bowl",
      nutrition_notes: "Light carbs, moderate protein from peanuts, easily digestible",
      condition_support: "Low-glycemic breakfast, quick energy without insulin spike",
      hormone_benefit: "Quick energy without weight gain, supports stable blood sugar",
      condition_fit: ["PCOS", "Diabetes", "Weight management"],
      diet: "veg"
    }
  ],
  lunch: [
    {
      id: "roti_sabzi",
      name: "Roti with Vegetable Sabzi",
      image: "/images/roti_sabzi.jpg",
      description: "Whole wheat bread with spiced vegetable curry",
      nutrition: { calories: 320, protein_g: 11, carbs_g: 52, fat_g: 8, iron_mg: 2.5, calcium_mg: 40, magnesium_mg: 28, fiber: 5 },
      tags: ["Whole grain", "Traditional"],
      supports: ["PCOS", "Digestion"],
      ingredients: ["Whole wheat flour 2 cups", "Onion 1 large", "Tomato 2 medium", "Bell pepper 1", "Carrot 1 medium", "Green peas 0.5 cup", "Ginger 1 tbsp", "Green chili 2", "Oil 2 tbsp", "Turmeric 0.5 tsp", "Salt to taste"],
      steps: [
        "Prepare roti dough: knead flour with water and pinch of salt, rest 20 minutes",
        "Heat oil, add ginger and chilies, cook 1 minute",
        "Add onions, sauté until golden 3-4 minutes",
        "Add tomatoes, cook until soft 2-3 minutes",
        "Add all vegetables and turmeric, stir well",
        "Cover and cook on medium heat for 5-7 minutes until vegetables are tender",
        "Divide roti dough into 6 portions and roll thin circles",
        "Cook on hot griddle/tawa 1-2 minutes per side until puffed",
        "Serve hot roti with vegetable sabzi on the side"
      ],
      prep_time: "25 min",
      cook_time: "20 min",
      serving_size: "3 roti + 1.5 cup sabzi",
      nutrition_notes: "High in fiber, minerals, sustained energy release",
      condition_support: "Whole grain sustains blood sugar, fiber aids hormonal balance",
      hormone_benefit: "Complex carbs stabilize hormones, high fiber supports estrogen metabolism",
      condition_fit: ["PCOS", "Thyroid", "IBS"],
      diet: "veg"
    },
    {
      id: "dal_rice",
      name: "Dal with Steamed Rice",
      image: "/images/dal_rice.jpg",
      description: "Lentil stew with tempered spices and rice",
      nutrition: { calories: 350, protein_g: 13, carbs_g: 58, fat_g: 6, iron_mg: 3.2, calcium_mg: 45, magnesium_mg: 32, fiber: 4.5 },
      tags: ["Comfort food", "Protein-rich"],
      supports: ["Anemia", "Digestion"],
      ingredients: ["Moong dal 1 cup", "Basmati rice 1.5 cups", "Onion 1 small", "Tomato 1 medium", "Ginger 0.5 tbsp", "Turmeric 0.5 tsp", "Oil 1.5 tbsp", "Cumin 0.5 tsp", "Asafoetida (hing) pinch", "Salt to taste", "Water 4 cups"],
      steps: [
        "Wash and soak moong dal and rice for 30 minutes",
        "Heat oil or ghee in pressure cooker",
        "Add cumin seeds and asafoetida, let it splutter",
        "Add ginger and tomato, cook 2 minutes",
        "Add turmeric and salt",
        "Add soaked dal and rice with water",
        "Pressure cook for 3-4 whistles until soft and creamy",
        "Open lid and stir well to combine",
        "Let it rest 2 minutes, serve warm"
      ],
      prep_time: "10 min",
      cook_time: "20 min",
      serving_size: "1.5 cups",
      nutrition_notes: "High iron content, complete protein when combined, easily digestible",
      condition_support: "Iron-rich for anemia, gentle digestion for sensitive stomachs",
      hormone_benefit: "Iron supports oxygen transport and energy, aids menstrual health",
      condition_fit: ["Anemia", "IBS", "Thyroid"],
      diet: "veg"
    },
    {
      id: "pulao_veg",
      name: "Vegetable Pulao",
      image: "/images/pulao.jpg",
      description: "Fragrant rice cooked with vegetables and spices",
      nutrition: { calories: 380, protein_g: 8, carbs_g: 62, fat_g: 10, iron_mg: 2.1, calcium_mg: 30, magnesium_mg: 25, fiber: 2.5 },
      tags: ["Aromatic", "One-pot"],
      supports: ["PCOS", "Energy boost"],
      ingredients: ["Basmati rice 2 cups", "Carrot 1 large", "Peas 0.75 cup", "Beans 0.5 cup", "Potato 1 medium", "Onion 1 large", "Bay leaves 2", "Cinnamon 1 inch", "Cardamom 3", "Oil 2 tbsp", "Salt to taste", "Water 3.5 cups"],
      steps: [
        "Wash and soak rice for 20 minutes",
        "Dice all vegetables into uniform 1 cm pieces",
        "Heat oil in heavy-bottomed pot",
        "Add bay leaves, cinnamon, and cardamom; let fragrance release 30 seconds",
        "Add diced onion, sauté until light golden 2-3 minutes",
        "Add all other vegetables except peas, stir for 2 minutes",
        "Add peas and stir for 1 minute",
        "Add drained rice and mix gently",
        "Pour water, stir once, add salt",
        "Bring to boil, then reduce to low heat",
        "Cover with aluminum foil then lid, cook 18-20 minutes until rice is tender",
        "Turn off heat, let rest 5 minutes covered",
        "Fluff with fork and serve hot"
      ],
      prep_time: "20 min",
      cook_time: "25 min",
      serving_size: "2 cups",
      nutrition_notes: "Balanced one-pot meal with vegetables, moderate calories, aromatic spices aid digestion",
      condition_support: "Well-balanced with vegetables for PCOS, moderate glycemic load",
      hormone_benefit: "Aromatic spices like cinnamon support insulin sensitivity",
      condition_fit: ["PCOS", "Diabetes"],
      diet: "veg"
    }
  ],
  dinner: [
    {
      id: "khichdi_comfort",
      name: "Moong Dal Khichdi",
      image: "/images/khichdi.jpg",
      description: "Comfort meal of lentils and rice with ghee tempering",
      nutrition: { calories: 340, protein_g: 12, carbs_g: 54, fat_g: 7, iron_mg: 2.4, calcium_mg: 50, magnesium_mg: 35, fiber: 4 },
      tags: ["Comfort", "Digestible", "Light"],
      supports: ["Digestion", "Thyroid"],
      ingredients: ["Moong dal 1 cup", "Basmati rice 1 cup", "Ginger 1 tbsp", "Green chili 2", "Turmeric 0.75 tsp", "Cumin 0.5 tsp", "Ghee 2 tbsp", "Salt to taste", "Water 3 cups"],
      steps: [
        "Wash and soak moong dal and rice together for 30 minutes",
        "Heat ghee in pressure cooker",
        "Add cumin seeds and let them splutter",
        "Add ginger and green chilies, cook for 1 minute",
        "Add turmeric and salt",
        "Add soaked dal and rice with water",
        "Stir gently",
        "Close lid and pressure cook for 3-4 whistles",
        "Let pressure release naturally for 2 minutes",
        "Open lid and mix well with spoon until creamy",
        "Top with extra ghee dollop if desired",
        "Serve warm and soft"
      ],
      prep_time: "10 min",
      cook_time: "20 min",
      serving_size: "1.5 cups",
      nutrition_notes: "Extremely digestible, warming spices support metabolism, nourishing ghee aids nutrient absorption",
      condition_support: "Ayurvedic comfort food for thyroid and digestive health",
      hormone_benefit: "Ghee supports hormone production, millet supports thyroid function",
      condition_fit: ["Thyroid", "IBS", "General recovery"],
      diet: "veg"
    },
    {
      id: "chilla_moong",
      name: "Moong Dal Chilla",
      image: "/images/chilla.jpg",
      description: "Savory pancakes made from lentil batter",
      nutrition: { calories: 280, protein_g: 14, carbs_g: 38, fat_g: 8, iron_mg: 2.8, calcium_mg: 60, magnesium_mg: 28, fiber: 3.5 },
      tags: ["High protein", "Vegetarian"],
      supports: ["PCOS", "Muscle building"],
      ingredients: ["Moong dal 1.5 cups", "Onion 1 large", "Tomato 1 medium", "Green chili 2", "Ginger 0.5 tbsp", "Cilantro 2 tbsp", "Oil 1.5 tbsp", "Asafoetida pinch", "Cumin 0.5 tsp", "Salt to taste", "Water 1.5 cups"],
      steps: [
        "Soak moong dal for 2-3 hours",
        "Grind soaked dal with minimal water to slightly thick paste",
        "Finely chop onion, tomato, ginger, and green chili",
        "Mix ground dal with chopped vegetables, cilantro, salt, and cumin",
        "Heat non-stick pan or tawa on medium heat",
        "Add oil and spread batter thin like crepe",
        "Cook for 2-3 minutes until bottom is golden and crispy",
        "Flip and cook other side for 1-2 minutes until edges are crispy",
        "Serve hot with chutney and yogurt"
      ],
      prep_time: "10 min (+ soaking)",
      cook_time: "15 min",
      serving_size: "2-3 chillas",
      nutrition_notes: "High protein from moong dal, fiber from vegetables, satiety-inducing",
      condition_support: "High protein supports lean muscle, stabilizes blood sugar",
      hormone_benefit: "Protein and fiber stabilize hormones, supports metabolic health",
      condition_fit: ["PCOS", "Diabetes", "Weight management"],
      diet: "veg"
    },
    {
      id: "paratha_sabzi",
      name: "Vegetable Paratha",
      image: "/images/paratha.jpg",
      description: "Layered whole wheat bread filled with vegetables",
      nutrition: { calories: 360, protein_g: 10, carbs_g: 50, fat_g: 13, iron_mg: 2.2, calcium_mg: 45, magnesium_mg: 30, fiber: 5 },
      tags: ["Whole grain", "Filling"],
      supports: ["Energy boost", "Satiety"],
      ingredients: ["Whole wheat flour 2 cups", "Carrot 1 large", "Cabbage 1 cup", "Green chili 2", "Onion 1 medium", "Ginger 1 tbsp", "Cilantro 2 tbsp", "Ghee or oil 3 tbsp", "Salt to taste", "Water 0.75 cup"],
      steps: [
        "Prepare dough with flour, water, salt, and knead well; rest 20 minutes",
        "Finely grate carrot and cabbage, squeeze excess water",
        "Mix grated vegetables with chopped ginger, green chili, cilantro, and salt",
        "Divide dough into 4 equal portions",
        "Roll first portion thin, spread vegetable filling inside",
        "Fold edges inward to seal filling",
        "Gently roll into paratha thickness",
        "Heat tawa/griddle on medium-high heat",
        "Place paratha on hot surface, cook 1 minute",
        "Flip and apply ghee on cooked side",
        "Flip again and apply ghee on second side",
        "Cook until brown spots appear and paratha is crispy-soft",
        "Repeat for remaining parathas",
        "Serve hot with yogurt or achaar"
      ],
      prep_time: "25 min",
      cook_time: "20 min",
      serving_size: "1 paratha",
      nutrition_notes: "Whole grain with fiber, nutrient-dense vegetables, satisfying meal",
      condition_support: "High fiber supports PCOS and digestive health",
      hormone_benefit: "Whole grains support sustained energy and hormone balance",
      condition_fit: ["PCOS", "IBS", "Weight management"],
      diet: "veg"
    }
  ],
  snack: [
    {
      id: "chikhalwali_snack",
      name: "Roasted Chikhalwali",
      image: "/images/chikhalwali.jpg",
      description: "Roasted gram snack with mild spices",
      nutrition: { calories: 150, protein_g: 6, carbs_g: 18, fat_g: 5, iron_mg: 1.5, calcium_mg: 25, magnesium_mg: 15, fiber: 2.5 },
      tags: ["Quick", "Crunchy"],
      supports: ["Energy boost", "Snacking"],
      ingredients: ["Chickpeas (chikhalwali) 2 cups", "Oil 2 tsp", "Turmeric 0.25 tsp", "Chili powder 0.25 tsp", "Cumin powder 0.25 tsp", "Asafoetida pinch", "Salt to taste"],
      steps: [
        "Soak chickpeas overnight, then boil until just tender but firm",
        "Drain completely and let dry",
        "Heat oil in pan, add cumin seeds and let splutter",
        "Add drained chickpeas, toss well",
        "Add turmeric, chili powder, and salt; mix thoroughly",
        "Spread on baking tray",
        "Roast in oven at 180°C for 15-20 minutes, stirring halfway",
        "Alternatively, roast in pan on medium heat for 10-12 minutes until crispy",
        "Cool completely before storing",
        "Enjoy as guilt-free crunchy snack"
      ],
      prep_time: "5 min (+ soaking overnight)",
      cook_time: "20 min",
      serving_size: "1/4 cup",
      nutrition_notes: "High protein and fiber, satisfying crunch, sustained energy",
      condition_support: "Protein-rich snack for PCOS, doesn't spike blood sugar",
      hormone_benefit: "Plant-based protein supports hormone synthesis",
      condition_fit: ["PCOS", "Diabetes", "Weight management"],
      diet: "veg"
    },
    {
      id: "idli_evening",
      name: "Idli with Chutney",
      image: "/images/idli_chutney.jpg",
      description: "Soft steamed cakes with coconut chutney",
      nutrition: { calories: 140, protein_g: 5, carbs_g: 22, fat_g: 3, iron_mg: 1.2, calcium_mg: 20, magnesium_mg: 12, fiber: 1.5 },
      tags: ["Light", "Traditional"],
      supports: ["Digestion", "Quick snack"],
      ingredients: ["Idli batter 1 cup", "Coconut 0.5 cup", "Ginger 1 tbsp", "Green chili 1", "Curry leaves 8", "Oil 1 tsp", "Mustard seeds 0.5 tsp", "Urad dal 1 tsp", "Salt to taste"],
      steps: [
        "Prepare or use ready fermented idli batter",
        "Pour batter into idli molds",
        "Steam for 8-10 minutes until set",
        "For chutney: grate fresh coconut",
        "Grind coconut with ginger, green chili, and minimal water to coarse paste",
        "Heat oil, add mustard seeds and urad dal, let splutter",
        "Add curry leaves, cook 30 seconds",
        "Mix this tempering into coconut paste",
        "Add salt to taste",
        "Serve soft idlis with fresh coconut chutney immediately"
      ],
      prep_time: "5 min",
      cook_time: "15 min",
      serving_size: "3-4 idlis + chutney",
      nutrition_notes: "Light, fermented, easily digestible, probiotic-rich",
      condition_support: "Light evening snack, aids digestion with fermented culture",
      hormone_benefit: "Fermented foods support gut bacteria and hormone metabolism",
      condition_fit: ["IBS", "Thyroid", "General health"],
      diet: "veg"
    },
    {
      id: "nuts_trail",
      name: "Mixed Nuts & Seeds",
      image: "/images/nuts.jpg",
      description: "Almonds, walnuts, and pumpkin seeds mix",
      nutrition: { calories: 200, protein_g: 7, carbs_g: 12, fat_g: 15, iron_mg: 1.8, calcium_mg: 70, magnesium_mg: 80, fiber: 2.5 },
      tags: ["Healthy fats", "Energy"],
      supports: ["Brain health", "Energy boost"],
      ingredients: ["Raw almonds 30g", "Raw walnuts 20g", "Pumpkin seeds 15g", "Flax seeds 10g"],
      steps: [
        "Use high-quality raw nuts and seeds",
        "Measure portions: 30g almonds, 20g walnuts, 15g pumpkin seeds, 10g flax seeds",
        "Mix all in a small bowl or container",
        "Store in airtight container away from heat and light",
        "Enjoy as snack with water or herbal tea",
        "No roasting or salting needed to preserve nutrient integrity"
      ],
      prep_time: "2 min",
      cook_time: "0 min",
      serving_size: "30g (small handful)",
      nutrition_notes: "Dense nutrition, healthy omega-3 fats, high magnesium and antioxidants",
      condition_support: "Brain-nourishing fats, supports hormone production",
      hormone_benefit: "Omega-3 and magnesium support hormonal balance and stress resilience",
      condition_fit: ["PCOS", "General wellness", "Brain health"],
      diet: "veg"
    }
  ],
  desserts: [
    {
      id: "kheer_milk",
      name: "Rice Kheer",
      image: "/images/kheer.jpg",
      description: "Creamy rice pudding with milk and cardamom",
      nutrition: { calories: 280, protein_g: 8, carbs_g: 42, fat_g: 9, iron_mg: 0.8, calcium_mg: 240, magnesium_mg: 22, fiber: 0.5 },
      tags: ["Creamy", "Traditional"],
      supports: ["Calcium boost", "Satiety"],
      ingredients: ["Basmati rice 0.5 cup", "Whole milk 2 cups", "Condensed milk 0.25 cup", "Cardamom pods 4", "Nuts mix 2 tbsp", "Ghee 1 tbsp", "Raisins 1 tbsp"],
      steps: [
        "Rinse rice lightly",
        "Heat ghee and toast rice lightly for 1-2 minutes",
        "Add milk and bring to boil",
        "Crush cardamom pods and add to milk",
        "Simmer on medium heat for 25-30 minutes, stirring frequently to prevent sticking",
        "When rice is soft and milk has thickened, add condensed milk",
        "Cook for another 5 minutes",
        "In separate pan, lightly roast nuts in ghee until fragrant",
        "Add roasted nuts and raisins to kheer",
        "Let cool to lukewarm temperature",
        "Chill in refrigerator for at least 2 hours",
        "Serve cold with extra nuts on top"
      ],
      prep_time: "10 min",
      cook_time: "35 min",
      serving_size: "1 cup (chilled)",
      nutrition_notes: "High calcium from milk, light dessert with whole grain rice",
      condition_support: "Calcium-rich for bone health, light and nourishing",
      hormone_benefit: "Milk calcium supports hormonal function and bone strength",
      condition_fit: ["General wellness", "Bone health"],
      diet: "veg"
    },
    {
      id: "laddu_date",
      name: "Date & Walnut Laddu",
      image: "/images/laddu.jpg",
      description: "No-cook energy balls with dates and nuts",
      nutrition: { calories: 220, protein_g: 5, carbs_g: 28, fat_g: 11, iron_mg: 1.5, calcium_mg: 35, magnesium_mg: 38, fiber: 3 },
      tags: ["No-cook", "Energy balls"],
      supports: ["Energy boost", "Iron"],
      ingredients: ["Pitted dates 1 cup (about 20 dates)", "Walnuts 0.5 cup", "Coconut powder 2 tbsp", "Ghee 1 tbsp", "Cardamom powder 0.25 tsp"],
      steps: [
        "Soak dates in warm water for 10 minutes to soften",
        "Drain and pit dates if not already pitted",
        "Chop walnuts finely or pulse in food processor until small pieces remain",
        "Add soaked dates, walnuts, and cardamom to blender or food processor",
        "Blend until mixture becomes sticky and holds together (do not over-blend to paste)",
        "Add ghee to help binding",
        "Take small portions (about 1 tbsp) and roll firmly into tight balls",
        "Roll in coconut powder to coat evenly",
        "Place on parchment paper in cool place",
        "Store in refrigerator in airtight container for up to 2 weeks",
        "Enjoy 1 laddu as post-meal sweet or energy boost"
      ],
      prep_time: "15 min",
      cook_time: "0 min",
      serving_size: "1 laddu (about 20g)",
      nutrition_notes: "Natural energy from dates, healthy fats from walnuts, high fiber",
      condition_support: "Natural energy without refined sugar, iron-rich dates support anemia",
      hormone_benefit: "Dates contain tannins that may support hormonal balance",
      condition_fit: ["Anemia", "Energy boost", "General wellness"],
      diet: "veg"
    },
    {
      id: "halwa_carrot",
      name: "Carrot Halwa",
      image: "/images/halwa.jpg",
      description: "Traditional grated carrot dessert with ghee",
      nutrition: { calories: 320, protein_g: 6, carbs_g: 42, fat_g: 14, iron_mg: 1.2, calcium_mg: 80, magnesium_mg: 20, fiber: 2 },
      tags: ["Warm", "Traditional"],
      supports: ["Vitamin A", "Comfort food"],
      ingredients: ["Carrots 4 large (about 400g)", "Ghee 4 tbsp", "Whole milk 1 cup", "Condensed milk 0.25 cup", "Cardamom pods 4", "Nuts (almonds, cashews) 2 tbsp", "Raisins 1 tbsp"],
      steps: [
        "Wash and peel carrots",
        "Grate carrots finely into long strands",
        "Heat 3 tbsp ghee in heavy-bottomed pan on medium-high heat",
        "Add grated carrots and roast for 8-10 minutes, stirring frequently until color deepens",
        "Add milk, crushed cardamom pods, stir well",
        "Simmer on medium heat for 15-20 minutes until milk is absorbed and carrots are soft",
        "Add condensed milk and remaining ghee, mix well",
        "Cook for another 3-4 minutes until ghee separates slightly on sides",
        "Chop nuts finely and roast in remaining ghee until golden",
        "Add roasted nuts and raisins to halwa",
        "Stir for 1 more minute",
        "Serve warm as traditional Ayurvedic comfort dessert"
      ],
      prep_time: "15 min",
      cook_time: "30 min",
      serving_size: "0.5 cup",
      nutrition_notes: "Rich in beta-carotene (Vitamin A), warming spices aid digestion",
      condition_support: "Nourishing Ayurvedic dessert supporting overall wellness",
      hormone_benefit: "Ghee supports hormone production, warming spices improve metabolism",
      condition_fit: ["General wellness", "Comfort and nourishment"],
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

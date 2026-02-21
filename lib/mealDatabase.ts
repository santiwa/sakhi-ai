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
    },
    {
      id: "masala_dosa",
      name: "Masala Dosa",
      image: "/images/masala_dosa.jpg",
      description: "Crispy fermented dosa with spiced potato filling",
      nutrition: {
        calories: 380,
        protein_g: 9,
        carbs_g: 52,
        fat_g: 14,
        iron_mg: 2.2,
        calcium_mg: 60,
        magnesium_mg: 48,
        potassium_mg: 300,
      },
      tags: ["Comfort", "South Indian"],
      supports: ["Energy boost", "Underweight support"],
    },
    {
      id: "veg_poha",
      name: "Vegetable Poha",
      image: "/images/poha.jpg",
      description: "Flattened rice cooked with peas, peanuts & turmeric",
      nutrition: {
        calories: 300,
        protein_g: 8,
        carbs_g: 48,
        fat_g: 9,
        iron_mg: 3.5,
        calcium_mg: 40,
        magnesium_mg: 50,
        potassium_mg: 250,
      },
      tags: ["Iron-rich", "Light"],
      supports: ["Anemia", "Weight management"],
    },
    {
      id: "moong_dal_chilla",
      name: "Moong Dal Chilla",
      image: "/images/moong_dal_chilla.jpg",
      description: "Protein-rich savory lentil pancake",
      nutrition: {
        calories: 260,
        protein_g: 14,
        carbs_g: 28,
        fat_g: 6,
        iron_mg: 2.8,
        calcium_mg: 55,
        magnesium_mg: 60,
        potassium_mg: 310,
      },
      tags: ["High protein", "Low GI"],
      supports: ["PCOS", "Weight loss", "Hormone balance"],
    },
  ],

  lunch: [
    {
      id: "dal_rice",
      name: "Dal with Steamed Rice",
      image: "/images/dal_rice.jpg",
      description: "Simple lentil curry with rice",
      nutrition: {
        calories: 420,
        protein_g: 14,
        carbs_g: 70,
        fat_g: 8,
        iron_mg: 3,
        calcium_mg: 90,
        magnesium_mg: 65,
        potassium_mg: 350,
      },
      tags: ["Balanced", "Comfort"],
      supports: ["Postpartum", "Energy stability"],
    },
    {
      id: "veg_khichdi",
      name: "Vegetable Khichdi",
      image: "/images/veg_khichdi.jpg",
      description: "Rice and lentils cooked with vegetables",
      nutrition: {
        calories: 360,
        protein_g: 12,
        carbs_g: 55,
        fat_g: 8,
        iron_mg: 3.2,
        calcium_mg: 85,
        magnesium_mg: 70,
        potassium_mg: 400,
      },
      tags: ["Gut-friendly", "Light"],
      supports: ["PCOS", "Digestion", "Recovery"],
    },
  ],

  dinner: [
    {
      id: "ragi_roti_sabzi",
      name: "Ragi Roti with Sabzi",
      image: "/images/ragi_roti.jpg",
      description: "Iron-rich millet roti with seasonal vegetables",
      nutrition: {
        calories: 350,
        protein_g: 11,
        carbs_g: 52,
        fat_g: 7,
        iron_mg: 4.5,
        calcium_mg: 120,
        magnesium_mg: 80,
        potassium_mg: 360,
      },
      tags: ["Iron-rich", "Millet-based"],
      supports: ["Anemia", "Bone health", "Thyroid support"],
    },
  ],

  snack: [
    {
      id: "sprouts_salad",
      name: "Sprouts Salad",
      image: "/images/sprouts.jpg",
      description: "Mixed sprouts with lemon and veggies",
      nutrition: {
        calories: 180,
        protein_g: 13,
        carbs_g: 22,
        fat_g: 2,
        iron_mg: 3.8,
        calcium_mg: 65,
        magnesium_mg: 70,
        potassium_mg: 300,
      },
      tags: ["High protein", "Low calorie"],
      supports: ["PCOS", "Weight loss"],
    },
  ],

  desserts: [
    {
      id: "jaggery_ladoo",
      name: "Jaggery Ladoo",
      image: "/images/jaggery_ladoo.jpg",
      description: "Traditional jaggery and peanut energy balls",
      nutrition: {
        calories: 120,
        protein_g: 2,
        iron_mg: 1.5,
        calcium_mg: 30,
        magnesium_mg: 20,
        potassium_mg: 70,
      },
      tags: ["Energy", "Natural sweetener"],
      supports: {
        anemia: "Jaggery provides natural iron for improving hemoglobin.",
        postpartum: "Supports energy restoration after childbirth.",
        pcos: "Healthier alternative to refined sugar desserts.",
      },
    },
    {
      id: "ragi_halwa",
      name: "Ragi Halwa",
      image: "/images/ragi_halwa.jpg",
      description: "Creamy millet-based traditional sweet",
      nutrition: {
        calories: 150,
        protein_g: 3,
        iron_mg: 2.2,
        calcium_mg: 110,
        magnesium_mg: 40,
        potassium_mg: 90,
      },
      tags: ["Calcium-rich", "Nutrient-dense"],
      supports: {
        bone_health: "High calcium supports bone density.",
        pregnancy: "Iron + calcium combination supports fetal development.",
      },
    },
  ],
}

// Meal unit mapping for proper serving display
// Replaces generic "cup rice" with meal-specific units

export const MEAL_UNIT_MAP: Record<string, { unit: string; base_portion: number }> = {
  // Discrete units (count items)
  "Idli with Sambar": { unit: "idli", base_portion: 2 },
  "Idli with Chutney": { unit: "idli", base_portion: 3 },
  "Masala Dosa": { unit: "dosa", base_portion: 1 },
  "Vegetable Uthappam": { unit: "uthappam", base_portion: 1 },
  "Moong Dal Chilla": { unit: "chilla", base_portion: 2 },
  "Oats Chilla": { unit: "chilla", base_portion: 2 },
  "Veg Sandwich": { unit: "sandwich", base_portion: 2 },
  "Paneer Sandwich": { unit: "sandwich", base_portion: 1 },
  "Cucumber Sandwich": { unit: "sandwich", base_portion: 1 },
  "Aloo Paratha": { unit: "paratha", base_portion: 1 },
  "Gobhi Paratha": { unit: "paratha", base_portion: 1 },
  "Methi Paratha": { unit: "paratha", base_portion: 1 },
  "Vegetable Paratha": { unit: "paratha", base_portion: 1 },

  // Cup-based units (prepared meals)
  "Vegetable Poha": { unit: "cup", base_portion: 1 },
  "Overnight Oats": { unit: "cup", base_portion: 1 },
  "Ven Pongal": { unit: "cup", base_portion: 1 },
  "Moong Dal Khichdi": { unit: "cup", base_portion: 1.5 },
  "Mixed Vegetable Curry": { unit: "cup", base_portion: 1.5 },
  "Lauki Curry": { unit: "cup", base_portion: 1.5 },
  "Chana Masala": { unit: "cup", base_portion: 1.5 },
  "Vegetable Pulao": { unit: "cup", base_portion: 1.5 },
  "Roti with Vegetable Sabzi": { unit: "roti", base_portion: 2 },
  "Dal with Steamed Rice": { unit: "rice_cup", base_portion: 0.75 },

  // Liquid units
  "Buttermilk with Spices": { unit: "ml", base_portion: 200 },

  // Desserts
  "Rice Kheer": { unit: "cup", base_portion: 0.5 },
  "Date & Walnut Laddu": { unit: "laddu", base_portion: 1 },
  "Carrot Halwa": { unit: "cup", base_portion: 0.5 },
  "Roasted Chikhalwali": { unit: "cup", base_portion: 0.25 },
  "Mixed Nuts & Seeds": { unit: "handful", base_portion: 1 },
}

// Get serving string for a meal
export function getServingUnit(mealName: string): string {
  const mapping = MEAL_UNIT_MAP[mealName]
  if (!mapping) return "serving"

  const { unit, base_portion } = mapping

  switch (unit) {
    case "idli":
      return `${base_portion} idlis`
    case "dosa":
      return `${base_portion} dosa`
    case "uthappam":
      return `${base_portion} uthappam`
    case "chilla":
      return `${base_portion} chillas`
    case "sandwich":
      return `${base_portion} triangles`
    case "paratha":
      return `${base_portion} paratha`
    case "roti":
      return `${base_portion} rotis`
    case "rice_cup":
      return `${base_portion} cup rice + dal`
    case "cup":
      return `${base_portion} cup`
    case "ml":
      return `${base_portion} ml`
    case "laddu":
      return `${base_portion} laddu`
    case "handful":
      return `${base_portion} handful`
    default:
      return `${base_portion}${unit}`
  }
}

// Adjust serving size based on user profile
export function adjustServing(mealName: string, age: number, activityLevel: string): string {
  const mapping = MEAL_UNIT_MAP[mealName]
  if (!mapping) return "serving"

  let portion = mapping.base_portion

  // Reduce for age >50
  if (age >= 50) {
    portion *= 0.9
  }

  // Reduce for low activity
  if (activityLevel === "low" || activityLevel === "sedentary") {
    portion *= 0.9
  }

  // Round appropriately
  const unit = mapping.unit
  let displayPortion = portion

  if (["idli", "dosa", "uthappam", "chilla", "paratha", "roti", "sandwich"].includes(unit)) {
    displayPortion = Math.round(portion * 2) / 2
  } else if (["cup", "rice_cup", "ml"].includes(unit)) {
    displayPortion = Math.round(portion * 4) / 4
  }

  // Format output
  switch (unit) {
    case "idli":
      return `${displayPortion} idlis`
    case "dosa":
      return `${displayPortion} dosa`
    case "uthappam":
      return `${displayPortion} uthappam`
    case "chilla":
      return `${displayPortion} chillas`
    case "sandwich":
      return `${displayPortion} triangles`
    case "paratha":
      return `${displayPortion} paratha`
    case "roti":
      return `${displayPortion} rotis`
    case "rice_cup":
      return `${displayPortion} cup + dal`
    case "cup":
      return `${displayPortion} cup`
    case "ml":
      return `${Math.round(displayPortion)} ml`
    case "laddu":
      return `${Math.round(displayPortion)} laddu`
    case "handful":
      return `${displayPortion} handful`
    default:
      return `${displayPortion}${unit}`
  }
}

// Allergy keyword mapping
const ALLERGY_KEYWORDS: Record<string, string[]> = {
  nuts: ["peanut", "peanuts", "cashew", "almond", "walnut", "nut", "nuts"],
  sesame: ["sesame", "til", "gingelly"],
  dairy: ["milk", "paneer", "curd", "butter", "ghee", "cheese", "cream"],
  egg: ["egg", "eggs"],
  fish: ["fish", "salmon", "mackerel", "sardine"],
  shellfish: ["prawn", "crab", "shrimp", "lobster"],
  soy: ["soy", "tofu", "soy sauce", "edamame"],
}

/**
 * Check if an ingredient matches any of the user's allergies
 */
export function isIngredientAllergen(
  ingredientName: string,
  userAllergies: string[]
): boolean {
  if (!ingredientName || userAllergies.length === 0) return false

  const lowerIngredient = ingredientName.toLowerCase()

  return userAllergies.some((allergy) => {
    const keywords = ALLERGY_KEYWORDS[allergy.toLowerCase()] || []
    return keywords.some((keyword) => lowerIngredient.includes(keyword))
  })
}

/**
 * Get allergy warning message for removed ingredients
 */
export function getAllergyWarningMessage(
  ingredientName: string,
  userAllergies: string[]
): string {
  if (!ingredientName || userAllergies.length === 0) return ""

  const lowerIngredient = ingredientName.toLowerCase()

  for (const allergy of userAllergies) {
    const keywords = ALLERGY_KEYWORDS[allergy.toLowerCase()] || []
    for (const keyword of keywords) {
      if (lowerIngredient.includes(keyword)) {
        return `You are allergic to ${allergy.toLowerCase()}. ${ingredientName} has been removed for your safety.`
      }
    }
  }

  return ""
}

/**
 * Filter ingredients and return removed allergens
 */
export function filterIngredientsByAllergies(
  ingredients: Array<{ name: string; [key: string]: any }>,
  userAllergies: string[]
): {
  filtered: Array<{ name: string; [key: string]: any }>
  removed: Array<{ name: string; allergy: string }>
} {
  const filtered: Array<{ name: string; [key: string]: any }> = []
  const removed: Array<{ name: string; allergy: string }> = []

  ingredients.forEach((ingredient) => {
    const allergyFound = userAllergies.find((allergy) => {
      const keywords = ALLERGY_KEYWORDS[allergy.toLowerCase()] || []
      const lowerName = ingredient.name.toLowerCase()
      return keywords.some((keyword) => lowerName.includes(keyword))
    })

    if (allergyFound) {
      removed.push({
        name: ingredient.name,
        allergy: allergyFound,
      })
    } else {
      filtered.push(ingredient)
    }
  })

  return { filtered, removed }
}

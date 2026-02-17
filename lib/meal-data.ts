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

const vegBreakfasts: MealItem[] = [
  { name: "Vegetable poha", note: "Light, iron-rich start" },
  { name: "Moong dal chilla", note: "Protein-packed pancake" },
  { name: "Oats upma with veggies", note: "Fiber-rich and filling" },
  { name: "Ragi dosa with chutney", note: "Calcium-rich traditional" },
  { name: "Besan cheela with paneer", note: "High protein, low carb" },
  { name: "Idli with sambar", note: "Fermented goodness, easy to digest" },
  { name: "Daliya porridge with nuts", note: "Whole grain energy" },
  { name: "Stuffed paratha with curd", note: "Balanced and satisfying" },
  { name: "Chia seed pudding with mango", note: "Omega-3 rich superfood" },
  { name: "Sprout salad with lemon", note: "Enzyme-rich fresh start" },
  { name: "Masala oats with spinach", note: "Iron-fortified warmth" },
  { name: "Sabudana khichdi", note: "Quick energy and light" },
  { name: "Paneer bhurji on toast", note: "Protein and calcium combo" },
  { name: "Banana smoothie with turmeric", note: "Anti-inflammatory blend" },
]

const nonVegBreakfasts: MealItem[] = [
  { name: "Egg bhurji with roti", note: "High-protein morning fuel" },
  { name: "Boiled eggs with toast", note: "Simple protein boost" },
  { name: "Chicken keema paratha", note: "Iron-rich and filling" },
  { name: "Omelette with veggies", note: "Balanced macro start" },
  { name: "Egg dosa", note: "South Indian protein twist" },
  { name: "Scrambled eggs with avocado toast", note: "Healthy fats and protein" },
  { name: "Fish curry with appam", note: "Omega-3 rich breakfast" },
  ...vegBreakfasts.slice(0, 7),
]

const vegMidSnacks: MealItem[] = [
  { name: "Roasted makhana", note: "Light, antioxidant-rich" },
  { name: "Mixed fruit bowl", note: "Vitamin C powerhouse" },
  { name: "Buttermilk with roasted cumin", note: "Cooling probiotic drink" },
  { name: "Dates and almonds", note: "Natural iron & energy" },
  { name: "Sprout chaat", note: "Fiber and protein snack" },
  { name: "Coconut water with lime", note: "Electrolyte refresher" },
  { name: "Carrot sticks with hummus", note: "Beta-carotene boost" },
  { name: "Roasted chana", note: "Crunchy protein snack" },
  { name: "Amla juice", note: "Vitamin C immunity boost" },
  { name: "Trail mix with seeds", note: "Omega-3 and zinc rich" },
  { name: "Cucumber raita", note: "Cool and probiotic" },
  { name: "Banana with peanut butter", note: "Energy and protein combo" },
]

const vegLunches: MealItem[] = [
  { name: "Dal tadka with brown rice", note: "Complete protein meal" },
  { name: "Rajma chawal", note: "Iron and fiber rich" },
  { name: "Palak paneer with roti", note: "Iron and calcium powerhouse" },
  { name: "Chole with jeera rice", note: "Protein-rich comfort food" },
  { name: "Mixed veg curry with millet roti", note: "Multi-nutrient balanced plate" },
  { name: "Sambar rice with papad", note: "South Indian protein bowl" },
  { name: "Kadhi chawal with salad", note: "Probiotic-rich curry" },
  { name: "Baingan bharta with bajra roti", note: "Fiber and antioxidant rich" },
  { name: "Moong dal khichdi", note: "Easy to digest, healing meal" },
  { name: "Paneer tikka wrap", note: "Protein-packed handheld" },
  { name: "Vegetable biryani with raita", note: "Fragrant balanced meal" },
  { name: "Tofu stir-fry with quinoa", note: "Plant protein with complete amino" },
]

const nonVegLunches: MealItem[] = [
  { name: "Chicken curry with brown rice", note: "Lean protein with whole grains" },
  { name: "Fish curry with rice", note: "Omega-3 rich balanced meal" },
  { name: "Egg curry with roti", note: "Budget-friendly protein" },
  { name: "Chicken biryani with raita", note: "Balanced spiced rice" },
  { name: "Grilled fish with salad", note: "Light and omega-rich" },
  { name: "Mutton keema with peas", note: "Iron-rich comfort meal" },
  ...vegLunches.slice(0, 6),
]

const vegEveSnacks: MealItem[] = [
  { name: "Masala chai with ragi biscuit", note: "Calcium-rich tea time" },
  { name: "Dhokla", note: "Fermented, light and protein-rich" },
  { name: "Peanut chikki", note: "Natural energy bar" },
  { name: "Roasted sweet potato", note: "Complex carb snack" },
  { name: "Green tea with dry fruits", note: "Antioxidant boost" },
  { name: "Murmura chaat", note: "Light iron-rich snack" },
  { name: "Paneer tikka bites", note: "Protein-rich appetizer" },
  { name: "Fruit smoothie with flax", note: "Omega-3 refresher" },
  { name: "Poha cutlet", note: "Iron and crunch" },
  { name: "Beetroot hummus with crackers", note: "Iron-rich dip" },
  { name: "Khakhra with pickle", note: "Crunchy Gujarati snack" },
  { name: "Vegetable soup", note: "Warm and nutrient-dense" },
]

const vegDinners: MealItem[] = [
  { name: "Lauki sabzi with roti", note: "Light, easy to digest" },
  { name: "Methi thepla with curd", note: "Iron-rich dinner" },
  { name: "Tofu bhurji with paratha", note: "Plant protein dinner" },
  { name: "Moong dal soup with toast", note: "Light protein-rich dinner" },
  { name: "Vegetable stew with appam", note: "South Indian comfort" },
  { name: "Paneer bhurji with chapati", note: "Calcium and protein" },
  { name: "Stuffed capsicum with dal", note: "Creative protein plate" },
  { name: "Palak dal with jeera rice", note: "Iron-fortified bowl" },
  { name: "Mixed vegetable paratha", note: "Balanced and filling" },
  { name: "Mushroom masala with quinoa", note: "Low-calorie protein dinner" },
  { name: "Kadai paneer with roti", note: "Rich and satisfying" },
  { name: "Vegetable khichdi with ghee", note: "Healing comfort meal" },
]

const nonVegDinners: MealItem[] = [
  { name: "Grilled chicken with salad", note: "Lean protein dinner" },
  { name: "Fish tikka with mint chutney", note: "Light omega-3 dinner" },
  { name: "Egg fried rice with veggies", note: "Quick balanced dinner" },
  { name: "Chicken soup with toast", note: "Comforting and light" },
  { name: "Tandoori fish with salad", note: "Protein-rich light meal" },
  { name: "Chicken stew with appam", note: "South Indian comfort" },
  ...vegDinners.slice(0, 6),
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

export function generateMealPlan(formData: FormData): DayPlan[] {
  const isVeg = formData.dietPreference === "Vegetarian"
  const days = formData.planDuration

  const breakfastPool = isVeg ? vegBreakfasts : nonVegBreakfasts
  const lunchPool = isVeg ? vegLunches : nonVegLunches
  const dinnerPool = isVeg ? vegDinners : nonVegDinners

  const selectedFocuses = pickUnique(dayFocusOptions, days)
  const selectedBreakfasts = pickUnique(breakfastPool, days)
  const selectedMidSnacks = pickUnique(vegMidSnacks, days)
  const selectedLunches = pickUnique(lunchPool, days)
  const selectedEveSnacks = pickUnique(vegEveSnacks, days)
  const selectedDinners = pickUnique(dinnerPool, days)

  const plan: DayPlan[] = []

  for (let i = 0; i < days; i++) {
    plan.push({
      day: i + 1,
      focus: selectedFocuses[i],
      meals: {
        breakfast: selectedBreakfasts[i],
        midMorningSnack: selectedMidSnacks[i],
        lunch: selectedLunches[i],
        eveningSnack: selectedEveSnacks[i],
        dinner: selectedDinners[i],
      },
    })
  }

  return plan
}

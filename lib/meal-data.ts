'use client'

export interface FormData {
  age: number
  height: number
  weight: number
  diet: 'veg' | 'non-veg' | 'egg'
  healthGoal: string
  biologicalStage: string
  activityLevel: string
}

export interface Ingredient {
  name: string
  gms: number
  cups: string
}

export interface Step {
  step: number
  instruction: string
}

export interface Meal {
  id: string
  name: string
  mealTime: 'breakfast' | 'lunch' | 'dinner' | 'midnight'
  diet: 'veg' | 'non-veg' | 'egg'
  image: string
  nutritionTags: string[]
  benefit: string
  personaNote: string
  ingredients_gms: Ingredient[]
  ingredients_cups: Ingredient[]
  steps: Step[]
}

const breakfastVegMeals: Meal[] = [
  {
    id: 'breakfast-veg-1',
    name: 'Moong Dal Chilla',
    mealTime: 'breakfast',
    diet: 'veg',
    image: '/images/meals/moong-dal-chilla.jpg',
    nutritionTags: ['High Protein', 'Iron-Rich', 'Easy Digest'],
    benefit: 'Protein-packed savory pancake that stabilizes blood sugar',
    personaNote: 'Perfect for menstruating cycle — iron boost to counteract blood loss',
    ingredients_gms: [
      { name: 'Moong dal (soaked)', gms: 60, cups: '⅓ cup' },
      { name: 'Onion, finely diced', gms: 25, cups: '2 tbsp' },
      { name: 'Green chilli', gms: 5, cups: '½ small' },
      { name: 'Coriander leaves', gms: 10, cups: '2 tbsp' },
      { name: 'Cumin powder', gms: 2, cups: '¼ tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
      { name: 'Oil for cooking', gms: 5, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Moong dal (soaked)', gms: 60, cups: '⅓ cup' },
      { name: 'Onion, finely diced', gms: 25, cups: '2 tbsp' },
      { name: 'Green chilli', gms: 5, cups: '½ small' },
      { name: 'Coriander leaves', gms: 10, cups: '2 tbsp' },
      { name: 'Cumin powder', gms: 2, cups: '¼ tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
      { name: 'Oil for cooking', gms: 5, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Blend soaked moong dal with minimal water into a thick batter' },
      { step: 2, instruction: 'Mix in onion, chilli, coriander, cumin, and salt' },
      { step: 3, instruction: 'Heat oil on medium-high heat in a non-stick pan' },
      { step: 4, instruction: 'Pour batter and spread into a round pancake' },
      { step: 5, instruction: 'Cook until golden on both sides (2 min per side)' },
      { step: 6, instruction: 'Serve with yogurt or chutney' },
    ],
  },
  {
    id: 'breakfast-veg-2',
    name: 'Vegetable Poha',
    mealTime: 'breakfast',
    diet: 'veg',
    image: '/images/meals/veg-poha.jpg',
    nutritionTags: ['Light', 'Iron-Rich', 'Quick to Make'],
    benefit: 'Light, iron-rich start to your morning with flattened rice',
    personaNote: 'Ideal for perimenopause — gentle digestion with iron support',
    ingredients_gms: [
      { name: 'Poha (flattened rice)', gms: 50, cups: '1 cup' },
      { name: 'Onion, chopped', gms: 30, cups: '¼ cup' },
      { name: 'Peanuts', gms: 10, cups: '2 tbsp' },
      { name: 'Curry leaves', gms: 3, cups: '5-6 leaves' },
      { name: 'Turmeric powder', gms: 1, cups: '¼ tsp' },
      { name: 'Mustard seeds', gms: 1, cups: '½ tsp' },
      { name: 'Lemon juice', gms: 10, cups: '1 tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Poha (flattened rice)', gms: 50, cups: '1 cup' },
      { name: 'Onion, chopped', gms: 30, cups: '¼ cup' },
      { name: 'Peanuts', gms: 10, cups: '2 tbsp' },
      { name: 'Curry leaves', gms: 3, cups: '5-6 leaves' },
      { name: 'Turmeric powder', gms: 1, cups: '¼ tsp' },
      { name: 'Mustard seeds', gms: 1, cups: '½ tsp' },
      { name: 'Lemon juice', gms: 10, cups: '1 tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Soak poha in water for 1-2 minutes until fluffy' },
      { step: 2, instruction: 'Heat oil in a pan and temper mustard seeds' },
      { step: 3, instruction: 'Add onion and cook until soft' },
      { step: 4, instruction: 'Add turmeric, curry leaves, and peanuts' },
      { step: 5, instruction: 'Toss in soaked poha gently' },
      { step: 6, instruction: 'Finish with lemon juice and serve hot' },
    ],
  },
  {
    id: 'breakfast-veg-3',
    name: 'Besan Cheela',
    mealTime: 'breakfast',
    diet: 'veg',
    image: '/images/meals/besan-cheela.jpg',
    nutritionTags: ['Protein', 'Gluten-Free', 'High Calcium'],
    benefit: 'Chickpea flour pancake loaded with protein and minerals',
    personaNote: 'Great for postpartum — supports bone health and lactation',
    ingredients_gms: [
      { name: 'Chickpea flour (besan)', gms: 50, cups: '½ cup' },
      { name: 'Yogurt', gms: 30, cups: '2 tbsp' },
      { name: 'Water', gms: 60, cups: '¼ cup' },
      { name: 'Onion, minced', gms: 25, cups: '2 tbsp' },
      { name: 'Green chilli', gms: 5, cups: '½ small' },
      { name: 'Ginger, grated', gms: 5, cups: '1 tsp' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Oil for cooking', gms: 5, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Chickpea flour (besan)', gms: 50, cups: '½ cup' },
      { name: 'Yogurt', gms: 30, cups: '2 tbsp' },
      { name: 'Water', gms: 60, cups: '¼ cup' },
      { name: 'Onion, minced', gms: 25, cups: '2 tbsp' },
      { name: 'Green chilli', gms: 5, cups: '½ small' },
      { name: 'Ginger, grated', gms: 5, cups: '1 tsp' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Oil for cooking', gms: 5, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Mix besan, yogurt, water, and spices into a smooth batter' },
      { step: 2, instruction: 'Add onion, chilli, and ginger' },
      { step: 3, instruction: 'Heat oil in a pan on medium-high heat' },
      { step: 4, instruction: 'Pour batter and spread thin' },
      { step: 5, instruction: 'Cook until edges are crispy (2 min per side)' },
      { step: 6, instruction: 'Serve with pickle or chutney' },
    ],
  },
]

const lunchVegMeals: Meal[] = [
  {
    id: 'lunch-veg-1',
    name: 'Rajma Chawal',
    mealTime: 'lunch',
    diet: 'veg',
    image: '/images/meals/rajma-chawal.jpg',
    nutritionTags: ['High Fiber', 'Iron-Rich', 'Satisfying'],
    benefit: 'Complete protein with beans and rice, deeply nourishing',
    personaNote: 'Supports menstruating cycle — iron and fiber for energy',
    ingredients_gms: [
      { name: 'Rajma (kidney beans)', gms: 60, cups: '⅓ cup cooked' },
      { name: 'Basmati rice', gms: 50, cups: '¼ cup dry' },
      { name: 'Onion', gms: 30, cups: '¼ cup' },
      { name: 'Tomato', gms: 40, cups: '⅓ cup' },
      { name: 'Ginger-garlic paste', gms: 5, cups: '1 tsp' },
      { name: 'Cumin seeds', gms: 1, cups: '½ tsp' },
      { name: 'Red chilli powder', gms: 2, cups: '¼ tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Rajma (kidney beans)', gms: 60, cups: '⅓ cup cooked' },
      { name: 'Basmati rice', gms: 50, cups: '¼ cup dry' },
      { name: 'Onion', gms: 30, cups: '¼ cup' },
      { name: 'Tomato', gms: 40, cups: '⅓ cup' },
      { name: 'Ginger-garlic paste', gms: 5, cups: '1 tsp' },
      { name: 'Cumin seeds', gms: 1, cups: '½ tsp' },
      { name: 'Red chilli powder', gms: 2, cups: '¼ tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Cook rajma with turmeric until soft' },
      { step: 2, instruction: 'Cook rice until fluffy in water' },
      { step: 3, instruction: 'Heat oil and fry onion until golden' },
      { step: 4, instruction: 'Add ginger-garlic paste and sauté' },
      { step: 5, instruction: 'Add tomato, chilli powder, and cooked rajma' },
      { step: 6, instruction: 'Simmer until flavors meld, then serve with rice' },
    ],
  },
  {
    id: 'lunch-veg-2',
    name: 'Vegetable Khichdi',
    mealTime: 'lunch',
    diet: 'veg',
    image: '/images/meals/veg-khichdi.jpg',
    nutritionTags: ['Easy Digest', 'Gentle', 'Complete Meal'],
    benefit: 'One-pot meal combining rice, lentils, and vegetables — easy to digest',
    personaNote: 'Perfect for postpartum — warm, easy-to-digest comfort food',
    ingredients_gms: [
      { name: 'Rice', gms: 40, cups: '¼ cup' },
      { name: 'Moong dal', gms: 25, cups: '2 tbsp' },
      { name: 'Mixed vegetables', gms: 60, cups: '½ cup' },
      { name: 'Ghee', gms: 5, cups: '1 tsp' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Cumin seeds', gms: 1, cups: '½ tsp' },
      { name: 'Water', gms: 300, cups: '1.25 cups' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    ingredients_cups: [
      { name: 'Rice', gms: 40, cups: '¼ cup' },
      { name: 'Moong dal', gms: 25, cups: '2 tbsp' },
      { name: 'Mixed vegetables', gms: 60, cups: '½ cup' },
      { name: 'Ghee', gms: 5, cups: '1 tsp' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Cumin seeds', gms: 1, cups: '½ tsp' },
      { name: 'Water', gms: 300, cups: '1.25 cups' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    steps: [
      { step: 1, instruction: 'Wash rice and moong dal, soak for 15 minutes' },
      { step: 2, instruction: 'Heat ghee and add cumin seeds' },
      { step: 3, instruction: 'Add rice and dal, stir for 1 minute' },
      { step: 4, instruction: 'Add vegetables and turmeric' },
      { step: 5, instruction: 'Pour water and bring to boil' },
      { step: 6, instruction: 'Pressure cook for 3 whistles or simmer covered until soft' },
    ],
  },
  {
    id: 'lunch-veg-3',
    name: 'Paneer Bhurji',
    mealTime: 'lunch',
    diet: 'veg',
    image: '/images/meals/paneer-bhurji.jpg',
    nutritionTags: ['High Protein', 'Calcium', 'Quick'],
    benefit: 'Scrambled paneer with vegetables — protein-packed and quick',
    personaNote: 'Supports bone health during perimenopause — rich in calcium',
    ingredients_gms: [
      { name: 'Paneer, crumbled', gms: 80, cups: '⅔ cup' },
      { name: 'Onion, diced', gms: 30, cups: '¼ cup' },
      { name: 'Tomato, diced', gms: 40, cups: '⅓ cup' },
      { name: 'Bell pepper', gms: 25, cups: '¼ cup' },
      { name: 'Green chilli', gms: 5, cups: '1 small' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    ingredients_cups: [
      { name: 'Paneer, crumbled', gms: 80, cups: '⅔ cup' },
      { name: 'Onion, diced', gms: 30, cups: '¼ cup' },
      { name: 'Tomato, diced', gms: 40, cups: '⅓ cup' },
      { name: 'Bell pepper', gms: 25, cups: '¼ cup' },
      { name: 'Green chilli', gms: 5, cups: '1 small' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    steps: [
      { step: 1, instruction: 'Heat oil in a pan' },
      { step: 2, instruction: 'Sauté onion and chilli until soft' },
      { step: 3, instruction: 'Add tomato and bell pepper, cook for 2 minutes' },
      { step: 4, instruction: 'Add turmeric and salt' },
      { step: 5, instruction: 'Add paneer and mix gently, cooking for 3-4 minutes' },
      { step: 6, instruction: 'Serve hot with roti or bread' },
    ],
  },
]

const dinnerVegMeals: Meal[] = [
  {
    id: 'dinner-veg-1',
    name: 'Dal Tadka with Brown Rice',
    mealTime: 'dinner',
    diet: 'veg',
    image: '/images/meals/dal-tadka.jpg',
    nutritionTags: ['Protein', 'Whole Grain', 'Comfort'],
    benefit: 'Complete protein combination with whole grain goodness',
    personaNote: 'Light, nourishing dinner for quality sleep and digestion',
    ingredients_gms: [
      { name: 'Toor dal', gms: 50, cups: '¼ cup' },
      { name: 'Brown rice', gms: 60, cups: '⅓ cup' },
      { name: 'Onion', gms: 25, cups: '2 tbsp' },
      { name: 'Tomato', gms: 30, cups: '¼ cup' },
      { name: 'Ghee', gms: 5, cups: '1 tsp' },
      { name: 'Cumin & mustard seeds', gms: 2, cups: '½ tsp each' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
    ],
    ingredients_cups: [
      { name: 'Toor dal', gms: 50, cups: '¼ cup' },
      { name: 'Brown rice', gms: 60, cups: '⅓ cup' },
      { name: 'Onion', gms: 25, cups: '2 tbsp' },
      { name: 'Tomato', gms: 30, cups: '¼ cup' },
      { name: 'Ghee', gms: 5, cups: '1 tsp' },
      { name: 'Cumin & mustard seeds', gms: 2, cups: '½ tsp each' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Cook dal until soft with turmeric' },
      { step: 2, instruction: 'Cook brown rice until fluffy' },
      { step: 3, instruction: 'Heat ghee and temper cumin and mustard seeds' },
      { step: 4, instruction: 'Add onion and tomato' },
      { step: 5, instruction: 'Pour this tadka over cooked dal' },
      { step: 6, instruction: 'Serve with brown rice' },
    ],
  },
  {
    id: 'dinner-veg-2',
    name: 'Methi Thepla with Curd',
    mealTime: 'dinner',
    diet: 'veg',
    image: '/images/meals/methi-thepla.jpg',
    nutritionTags: ['Iron-Rich', 'Easy Digest', 'Traditional'],
    benefit: 'Iron-rich fenugreek flatbread with cooling yogurt',
    personaNote: 'Gentle dinner after fenugreek leaves — aids digestion and hormones',
    ingredients_gms: [
      { name: 'Whole wheat flour', gms: 50, cups: '½ cup' },
      { name: 'Fresh fenugreek leaves', gms: 30, cups: '2 cups loosely packed' },
      { name: 'Curd', gms: 60, cups: '¼ cup' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Chilli powder', gms: 1, cups: '¼ tsp' },
      { name: 'Oil for cooking', gms: 5, cups: '1 tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    ingredients_cups: [
      { name: 'Whole wheat flour', gms: 50, cups: '½ cup' },
      { name: 'Fresh fenugreek leaves', gms: 30, cups: '2 cups loosely packed' },
      { name: 'Curd', gms: 60, cups: '¼ cup' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Chilli powder', gms: 1, cups: '¼ tsp' },
      { name: 'Oil for cooking', gms: 5, cups: '1 tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    steps: [
      { step: 1, instruction: 'Mix flour, methi leaves, curd, turmeric, chilli, and salt' },
      { step: 2, instruction: 'Add minimal water and knead into soft dough' },
      { step: 3, instruction: 'Rest dough for 15 minutes' },
      { step: 4, instruction: 'Divide into balls and roll into thin circles' },
      { step: 5, instruction: 'Heat oil in a pan and cook theplas until golden' },
      { step: 6, instruction: 'Serve with additional yogurt' },
    ],
  },
  {
    id: 'dinner-veg-3',
    name: 'Vegetable Stew',
    mealTime: 'dinner',
    diet: 'veg',
    image: '/images/meals/veg-stew.jpg',
    nutritionTags: ['Light', 'Warming', 'Anti-Inflammatory'],
    benefit: 'Warming vegetable stew with coconut milk — gentle on digestion',
    personaNote: 'Soothing for menopause symptoms — warm, hydrating, nourishing',
    ingredients_gms: [
      { name: 'Mixed vegetables', gms: 100, cups: '¾ cup' },
      { name: 'Coconut milk', gms: 80, cups: '⅓ cup' },
      { name: 'Onion', gms: 25, cups: '2 tbsp' },
      { name: 'Ginger', gms: 5, cups: '1 tsp' },
      { name: 'Green cardamom', gms: 2, cups: '2 pods' },
      { name: 'Black pepper', gms: 1, cups: '¼ tsp' },
      { name: 'Curry leaves', gms: 3, cups: '5-6 leaves' },
    ],
    ingredients_cups: [
      { name: 'Mixed vegetables', gms: 100, cups: '¾ cup' },
      { name: 'Coconut milk', gms: 80, cups: '⅓ cup' },
      { name: 'Onion', gms: 25, cups: '2 tbsp' },
      { name: 'Ginger', gms: 5, cups: '1 tsp' },
      { name: 'Green cardamom', gms: 2, cups: '2 pods' },
      { name: 'Black pepper', gms: 1, cups: '¼ tsp' },
      { name: 'Curry leaves', gms: 3, cups: '5-6 leaves' },
    ],
    steps: [
      { step: 1, instruction: 'Boil water and add vegetables' },
      { step: 2, instruction: 'Cook until vegetables are tender' },
      { step: 3, instruction: 'Add ginger, cardamom, and curry leaves' },
      { step: 4, instruction: 'Pour coconut milk slowly' },
      { step: 5, instruction: 'Simmer for 5 minutes' },
      { step: 6, instruction: 'Season with black pepper and serve' },
    ],
  },
]

const midnightVegMeals: Meal[] = [
  {
    id: 'midnight-veg-1',
    name: 'Banana Smoothie',
    mealTime: 'midnight',
    diet: 'veg',
    image: '/images/meals/banana-smoothie.jpg',
    nutritionTags: ['Quick', 'Calming', 'Potassium'],
    benefit: 'Creamy banana smoothie with milk — promotes restful sleep',
    personaNote: 'Light late-night option with natural sleep-inducing properties',
    ingredients_gms: [
      { name: 'Banana', gms: 100, cups: '1 medium' },
      { name: 'Milk', gms: 150, cups: '⅔ cup' },
      { name: 'Honey', gms: 10, cups: '1 tsp' },
      { name: 'Nutmeg', gms: 0.5, cups: 'pinch' },
    ],
    ingredients_cups: [
      { name: 'Banana', gms: 100, cups: '1 medium' },
      { name: 'Milk', gms: 150, cups: '⅔ cup' },
      { name: 'Honey', gms: 10, cups: '1 tsp' },
      { name: 'Nutmeg', gms: 0.5, cups: 'pinch' },
    ],
    steps: [
      { step: 1, instruction: 'Peel banana and cut into chunks' },
      { step: 2, instruction: 'Add banana, milk, honey, and nutmeg to blender' },
      { step: 3, instruction: 'Blend until smooth' },
      { step: 4, instruction: 'Pour into glass and serve chilled or at room temperature' },
    ],
  },
  {
    id: 'midnight-veg-2',
    name: 'Roasted Chana',
    mealTime: 'midnight',
    diet: 'veg',
    image: '/images/meals/roasted-chana.jpg',
    nutritionTags: ['Crunchy', 'Protein', 'Light'],
    benefit: 'Crunchy roasted chickpeas — satisfying light snack',
    personaNote: 'Perfect midnight munch without heavy digestion load',
    ingredients_gms: [
      { name: 'Chickpeas (cooked)', gms: 80, cups: '⅔ cup' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
      { name: 'Chaat masala', gms: 1, cups: '¼ tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    ingredients_cups: [
      { name: 'Chickpeas (cooked)', gms: 80, cups: '⅔ cup' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
      { name: 'Chaat masala', gms: 1, cups: '¼ tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    steps: [
      { step: 1, instruction: 'Pat dry cooked chickpeas with a towel' },
      { step: 2, instruction: 'Toss with oil, chaat masala, and salt' },
      { step: 3, instruction: 'Spread on a baking sheet' },
      { step: 4, instruction: 'Roast at 180°C for 20-25 minutes, stirring occasionally' },
      { step: 5, instruction: 'Cool and store in an airtight container' },
    ],
  },
  {
    id: 'midnight-veg-3',
    name: 'Fruit Yogurt',
    mealTime: 'midnight',
    diet: 'veg',
    image: '/images/meals/fruit-yogurt.jpg',
    nutritionTags: ['Probiotic', 'Light', 'Cooling'],
    benefit: 'Cooling yogurt with fresh fruit — aids digestion and sleep',
    personaNote: 'Soothing late-night option with digestive benefits',
    ingredients_gms: [
      { name: 'Plain yogurt', gms: 150, cups: '⅔ cup' },
      { name: 'Banana, sliced', gms: 60, cups: '½ medium' },
      { name: 'Apple, chopped', gms: 50, cups: '½ small' },
      { name: 'Honey', gms: 10, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Plain yogurt', gms: 150, cups: '⅔ cup' },
      { name: 'Banana, sliced', gms: 60, cups: '½ medium' },
      { name: 'Apple, chopped', gms: 50, cups: '½ small' },
      { name: 'Honey', gms: 10, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Pour yogurt into a bowl' },
      { step: 2, instruction: 'Add sliced banana and chopped apple' },
      { step: 3, instruction: 'Drizzle with honey' },
      { step: 4, instruction: 'Mix gently and serve immediately' },
    ],
  },
]

const breakfastNonVegMeals: Meal[] = [
  {
    id: 'breakfast-nonveg-1',
    name: 'Egg Bhurji with Roti',
    mealTime: 'breakfast',
    diet: 'non-veg',
    image: '/images/meals/egg-bhurji.jpg',
    nutritionTags: ['High Protein', 'Iron-Rich', 'Quick'],
    benefit: 'Scrambled eggs with vegetables — complete protein breakfast',
    personaNote: 'Iron powerhouse for menstruating cycle — supports energy',
    ingredients_gms: [
      { name: 'Eggs', gms: 100, cups: '2 large' },
      { name: 'Onion, chopped', gms: 30, cups: '¼ cup' },
      { name: 'Tomato, diced', gms: 30, cups: '¼ cup' },
      { name: 'Green chilli', gms: 5, cups: '1 small' },
      { name: 'Whole wheat roti', gms: 0, cups: '2 pcs' },
      { name: 'Butter', gms: 5, cups: '1 tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    ingredients_cups: [
      { name: 'Eggs', gms: 100, cups: '2 large' },
      { name: 'Onion, chopped', gms: 30, cups: '¼ cup' },
      { name: 'Tomato, diced', gms: 30, cups: '¼ cup' },
      { name: 'Green chilli', gms: 5, cups: '1 small' },
      { name: 'Whole wheat roti', gms: 0, cups: '2 pcs' },
      { name: 'Butter', gms: 5, cups: '1 tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    steps: [
      { step: 1, instruction: 'Heat butter in a pan' },
      { step: 2, instruction: 'Sauté onion and chilli until soft' },
      { step: 3, instruction: 'Add diced tomato' },
      { step: 4, instruction: 'Pour beaten eggs and scramble gently' },
      { step: 5, instruction: 'Cook until eggs are fluffy' },
      { step: 6, instruction: 'Serve hot with roti' },
    ],
  },
  {
    id: 'breakfast-nonveg-2',
    name: 'Chicken Keema Paratha',
    mealTime: 'breakfast',
    diet: 'non-veg',
    image: '/images/meals/chicken-keema.jpg',
    nutritionTags: ['High Protein', 'Satisfying', 'Filling'],
    benefit: 'Spiced ground chicken wrapped in flatbread — hearty breakfast',
    personaNote: 'Protein-rich for sustained energy throughout morning',
    ingredients_gms: [
      { name: 'Ground chicken', gms: 80, cups: '⅓ cup' },
      { name: 'Whole wheat flour', gms: 60, cups: '½ cup' },
      { name: 'Onion, minced', gms: 25, cups: '2 tbsp' },
      { name: 'Green chilli', gms: 5, cups: '½ small' },
      { name: 'Ginger-garlic paste', gms: 5, cups: '1 tsp' },
      { name: 'Oil', gms: 10, cups: '2 tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    ingredients_cups: [
      { name: 'Ground chicken', gms: 80, cups: '⅓ cup' },
      { name: 'Whole wheat flour', gms: 60, cups: '½ cup' },
      { name: 'Onion, minced', gms: 25, cups: '2 tbsp' },
      { name: 'Green chilli', gms: 5, cups: '½ small' },
      { name: 'Ginger-garlic paste', gms: 5, cups: '1 tsp' },
      { name: 'Oil', gms: 10, cups: '2 tsp' },
      { name: 'Salt', gms: 0, cups: 'to taste' },
    ],
    steps: [
      { step: 1, instruction: 'Heat oil and fry ground chicken until cooked' },
      { step: 2, instruction: 'Add onion, chilli, and ginger-garlic paste' },
      { step: 3, instruction: 'Season with salt and let cool' },
      { step: 4, instruction: 'Mix flour with water to make dough' },
      { step: 5, instruction: 'Roll dough, fill with chicken, seal edges' },
      { step: 6, instruction: 'Cook paratha on hot griddle until golden' },
    ],
  },
  {
    id: 'breakfast-nonveg-3',
    name: 'Fish Cake with Toast',
    mealTime: 'breakfast',
    diet: 'non-veg',
    image: '/images/meals/fish-cake.jpg',
    nutritionTags: ['Omega-3', 'Light', 'Protein'],
    benefit: 'Pan-fried fish cake with whole grain toast — omega-3 start',
    personaNote: 'Brain health and hormone balance support with omega-3s',
    ingredients_gms: [
      { name: 'Fish fillets', gms: 80, cups: '⅓ cup' },
      { name: 'Potato, boiled', gms: 60, cups: '1 small' },
      { name: 'Onion, minced', gms: 20, cups: '1.5 tbsp' },
      { name: 'Whole wheat bread', gms: 40, cups: '2 slices' },
      { name: 'Egg', gms: 50, cups: '1 large' },
      { name: 'Oil for frying', gms: 5, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Fish fillets', gms: 80, cups: '⅓ cup' },
      { name: 'Potato, boiled', gms: 60, cups: '1 small' },
      { name: 'Onion, minced', gms: 20, cups: '1.5 tbsp' },
      { name: 'Whole wheat bread', gms: 40, cups: '2 slices' },
      { name: 'Egg', gms: 50, cups: '1 large' },
      { name: 'Oil for frying', gms: 5, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Flake cooked fish and mash with boiled potato' },
      { step: 2, instruction: 'Mix in onion, salt, and pepper' },
      { step: 3, instruction: 'Form into patties and dip in beaten egg' },
      { step: 4, instruction: 'Pan-fry until golden on both sides' },
      { step: 5, instruction: 'Toast whole wheat bread' },
      { step: 6, instruction: 'Serve cake on toast with lemon' },
    ],
  },
]

// Additional non-veg meals for lunch, dinner, midnight...
const lunchNonVegMeals: Meal[] = [
  {
    id: 'lunch-nonveg-1',
    name: 'Chicken Curry with Brown Rice',
    mealTime: 'lunch',
    diet: 'non-veg',
    image: '/images/meals/chicken-curry.jpg',
    nutritionTags: ['High Protein', 'Whole Grain', 'Satisfying'],
    benefit: 'Tender chicken in aromatic curry with whole grain rice',
    personaNote: 'Lean protein for sustained energy and hormonal balance',
    ingredients_gms: [
      { name: 'Chicken breast', gms: 100, cups: '⅖ cup' },
      { name: 'Brown rice', gms: 60, cups: '⅓ cup' },
      { name: 'Onion', gms: 30, cups: '¼ cup' },
      { name: 'Tomato', gms: 40, cups: '⅓ cup' },
      { name: 'Ginger-garlic paste', gms: 5, cups: '1 tsp' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Garam masala', gms: 2, cups: '½ tsp' },
    ],
    ingredients_cups: [
      { name: 'Chicken breast', gms: 100, cups: '⅖ cup' },
      { name: 'Brown rice', gms: 60, cups: '⅓ cup' },
      { name: 'Onion', gms: 30, cups: '¼ cup' },
      { name: 'Tomato', gms: 40, cups: '⅓ cup' },
      { name: 'Ginger-garlic paste', gms: 5, cups: '1 tsp' },
      { name: 'Turmeric', gms: 1, cups: '¼ tsp' },
      { name: 'Garam masala', gms: 2, cups: '½ tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Marinate chicken in yogurt and spices for 20 minutes' },
      { step: 2, instruction: 'Cook brown rice in separate pot' },
      { step: 3, instruction: 'Heat oil and fry onion until golden' },
      { step: 4, instruction: 'Add ginger-garlic paste and cook for 1 minute' },
      { step: 5, instruction: 'Add marinated chicken and cook until tender' },
      { step: 6, instruction: 'Serve curry with brown rice' },
    ],
  },
  {
    id: 'lunch-nonveg-2',
    name: 'Egg Fried Rice',
    mealTime: 'lunch',
    diet: 'non-veg',
    image: '/images/meals/egg-fried-rice.jpg',
    nutritionTags: ['Quick', 'High Protein', 'One-Pot'],
    benefit: 'Fluffy rice with eggs and vegetables — complete meal',
    personaNote: 'Quick, nourishing lunch with balanced macros',
    ingredients_gms: [
      { name: 'Cooked rice', gms: 100, cups: '½ cup' },
      { name: 'Eggs', gms: 100, cups: '2 large' },
      { name: 'Mixed vegetables', gms: 60, cups: '½ cup' },
      { name: 'Green onion', gms: 20, cups: '2 tbsp' },
      { name: 'Soy sauce', gms: 10, cups: '1 tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Cooked rice', gms: 100, cups: '½ cup' },
      { name: 'Eggs', gms: 100, cups: '2 large' },
      { name: 'Mixed vegetables', gms: 60, cups: '½ cup' },
      { name: 'Green onion', gms: 20, cups: '2 tbsp' },
      { name: 'Soy sauce', gms: 10, cups: '1 tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Heat oil in a wok or large pan' },
      { step: 2, instruction: 'Scramble eggs and set aside' },
      { step: 3, instruction: 'Stir-fry vegetables briefly' },
      { step: 4, instruction: 'Add cooked rice and break any clumps' },
      { step: 5, instruction: 'Mix in soy sauce and cooked eggs' },
      { step: 6, instruction: 'Toss in green onion and serve hot' },
    ],
  },
  {
    id: 'lunch-nonveg-3',
    name: 'Fish Curry with Rice',
    mealTime: 'lunch',
    diet: 'non-veg',
    image: '/images/meals/fish-curry.jpg',
    nutritionTags: ['Omega-3', 'Protein', 'Light'],
    benefit: 'Tender fish in coconut-based curry — omega-3 powerhouse',
    personaNote: 'Brain health and anti-inflammatory benefits',
    ingredients_gms: [
      { name: 'Fish fillets', gms: 100, cups: '⅖ cup' },
      { name: 'Basmati rice', gms: 60, cups: '⅓ cup' },
      { name: 'Coconut milk', gms: 80, cups: '⅓ cup' },
      { name: 'Onion', gms: 30, cups: '¼ cup' },
      { name: 'Tomato', gms: 30, cups: '¼ cup' },
      { name: 'Fish masala', gms: 2, cups: '½ tsp' },
      { name: 'Curry leaves', gms: 3, cups: '5-6 leaves' },
    ],
    ingredients_cups: [
      { name: 'Fish fillets', gms: 100, cups: '⅖ cup' },
      { name: 'Basmati rice', gms: 60, cups: '⅓ cup' },
      { name: 'Coconut milk', gms: 80, cups: '⅓ cup' },
      { name: 'Onion', gms: 30, cups: '¼ cup' },
      { name: 'Tomato', gms: 30, cups: '¼ cup' },
      { name: 'Fish masala', gms: 2, cups: '½ tsp' },
      { name: 'Curry leaves', gms: 3, cups: '5-6 leaves' },
    ],
    steps: [
      { step: 1, instruction: 'Rub fish with salt and turmeric' },
      { step: 2, instruction: 'Cook basmati rice' },
      { step: 3, instruction: 'Heat oil and sauté onion' },
      { step: 4, instruction: 'Add tomato and fish masala' },
      { step: 5, instruction: 'Add fish and cook gently for 5-7 minutes' },
      { step: 6, instruction: 'Pour coconut milk and simmer, serve with rice' },
    ],
  },
]

const dinnerNonVegMeals: Meal[] = [
  {
    id: 'dinner-nonveg-1',
    name: 'Grilled Chicken Salad',
    mealTime: 'dinner',
    diet: 'non-veg',
    image: '/images/meals/grilled-chicken.jpg',
    nutritionTags: ['Light', 'High Protein', 'Fresh'],
    benefit: 'Lean grilled chicken with fresh greens — light, satisfying dinner',
    personaNote: 'Perfect for hormone balance — lean protein with greens',
    ingredients_gms: [
      { name: 'Chicken breast', gms: 100, cups: '⅖ cup' },
      { name: 'Mixed salad greens', gms: 80, cups: '2 cups' },
      { name: 'Cucumber', gms: 40, cups: '⅓ cup' },
      { name: 'Cherry tomatoes', gms: 40, cups: '⅓ cup' },
      { name: 'Olive oil', gms: 5, cups: '1 tsp' },
      { name: 'Lemon juice', gms: 10, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Chicken breast', gms: 100, cups: '⅖ cup' },
      { name: 'Mixed salad greens', gms: 80, cups: '2 cups' },
      { name: 'Cucumber', gms: 40, cups: '⅓ cup' },
      { name: 'Cherry tomatoes', gms: 40, cups: '⅓ cup' },
      { name: 'Olive oil', gms: 5, cups: '1 tsp' },
      { name: 'Lemon juice', gms: 10, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Season chicken breast with salt and spices' },
      { step: 2, instruction: 'Grill on high heat for 6-8 minutes per side' },
      { step: 3, instruction: 'Rest chicken for 5 minutes, then slice' },
      { step: 4, instruction: 'Toss salad greens with olive oil and lemon' },
      { step: 5, instruction: 'Add cucumber and cherry tomatoes' },
      { step: 6, instruction: 'Top with sliced chicken and serve' },
    ],
  },
  {
    id: 'dinner-nonveg-2',
    name: 'Egg Curry with Roti',
    mealTime: 'dinner',
    diet: 'egg',
    image: '/images/meals/egg-curry.jpg',
    nutritionTags: ['Protein', 'Comfort', 'Satisfying'],
    benefit: 'Hard-boiled eggs in aromatic curry — satisfying dinner',
    personaNote: 'Iron-rich option for menstruating cycle support',
    ingredients_gms: [
      { name: 'Eggs', gms: 100, cups: '2 large' },
      { name: 'Onion', gms: 30, cups: '¼ cup' },
      { name: 'Tomato', gms: 40, cups: '⅓ cup' },
      { name: 'Whole wheat roti', gms: 0, cups: '2 pcs' },
      { name: 'Ginger-garlic paste', gms: 5, cups: '1 tsp' },
      { name: 'Garam masala', gms: 2, cups: '½ tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Eggs', gms: 100, cups: '2 large' },
      { name: 'Onion', gms: 30, cups: '¼ cup' },
      { name: 'Tomato', gms: 40, cups: '⅓ cup' },
      { name: 'Whole wheat roti', gms: 0, cups: '2 pcs' },
      { name: 'Ginger-garlic paste', gms: 5, cups: '1 tsp' },
      { name: 'Garam masala', gms: 2, cups: '½ tsp' },
      { name: 'Oil', gms: 5, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Hard boil eggs and peel' },
      { step: 2, instruction: 'Heat oil and fry onion until golden' },
      { step: 3, instruction: 'Add ginger-garlic paste' },
      { step: 4, instruction: 'Add tomato and garam masala' },
      { step: 5, instruction: 'Add eggs gently and simmer' },
      { step: 6, instruction: 'Serve with roti' },
    ],
  },
  {
    id: 'dinner-nonveg-3',
    name: 'Tandoori Chicken with Rice',
    mealTime: 'dinner',
    diet: 'non-veg',
    image: '/images/meals/tandoori-chicken.jpg',
    nutritionTags: ['Protein', 'Healthy', 'Flavorful'],
    benefit: 'Marinated and grilled chicken with basmati rice',
    personaNote: 'High protein, low fat option for sustained energy',
    ingredients_gms: [
      { name: 'Chicken breast', gms: 120, cups: '½ cup' },
      { name: 'Yogurt', gms: 50, cups: '¼ cup' },
      { name: 'Basmati rice', gms: 60, cups: '⅓ cup' },
      { name: 'Tandoori masala', gms: 5, cups: '1 tsp' },
      { name: 'Lemon juice', gms: 10, cups: '1 tsp' },
      { name: 'Ginger', gms: 5, cups: '1 tsp' },
    ],
    ingredients_cups: [
      { name: 'Chicken breast', gms: 120, cups: '½ cup' },
      { name: 'Yogurt', gms: 50, cups: '¼ cup' },
      { name: 'Basmati rice', gms: 60, cups: '⅓ cup' },
      { name: 'Tandoori masala', gms: 5, cups: '1 tsp' },
      { name: 'Lemon juice', gms: 10, cups: '1 tsp' },
      { name: 'Ginger', gms: 5, cups: '1 tsp' },
    ],
    steps: [
      { step: 1, instruction: 'Mix yogurt, tandoori masala, lemon, and ginger' },
      { step: 2, instruction: 'Marinate chicken for 30 minutes' },
      { step: 3, instruction: 'Grill or bake at 200°C for 20-25 minutes' },
      { step: 4, instruction: 'Cook basmati rice separately' },
      { step: 5, instruction: 'Rest chicken, slice, and serve' },
      { step: 6, instruction: 'Plate with rice and fresh lemon' },
    ],
  },
]

const midnightNonVegMeals: Meal[] = [
  {
    id: 'midnight-nonveg-1',
    name: 'Egg Curry Snack',
    mealTime: 'midnight',
    diet: 'egg',
    image: '/images/meals/egg-snack.jpg',
    nutritionTags: ['Quick', 'Protein', 'Light'],
    benefit: 'Quick egg curry with bread — satisfying light snack',
    personaNote: 'Late-night protein without heavy digestion',
    ingredients_gms: [
      { name: 'Eggs', gms: 100, cups: '2 large' },
      { name: 'Whole wheat bread', gms: 40, cups: '2 slices' },
      { name: 'Onion', gms: 20, cups: '2 tbsp' },
      { name: 'Tomato', gms: 20, cups: '2 tbsp' },
    ],
    ingredients_cups: [
      { name: 'Eggs', gms: 100, cups: '2 large' },
      { name: 'Whole wheat bread', gms: 40, cups: '2 slices' },
      { name: 'Onion', gms: 20, cups: '2 tbsp' },
      { name: 'Tomato', gms: 20, cups: '2 tbsp' },
    ],
    steps: [
      { step: 1, instruction: 'Scramble eggs lightly with onion and tomato' },
      { step: 2, instruction: 'Toast bread' },
      { step: 3, instruction: 'Serve eggs on toast' },
    ],
  },
  {
    id: 'midnight-nonveg-2',
    name: 'Fish Snack',
    mealTime: 'midnight',
    diet: 'non-veg',
    image: '/images/meals/fish-snack.jpg',
    nutritionTags: ['Omega-3', 'Light', 'Protein'],
    benefit: 'Quick pan-fried fish with toast — omega-3 snack',
    personaNote: 'Brain support late-night option',
    ingredients_gms: [
      { name: 'Fish fillet', gms: 80, cups: '⅓ cup' },
      { name: 'Whole wheat toast', gms: 40, cups: '2 slices' },
      { name: 'Lemon', gms: 10, cups: '½ small' },
    ],
    ingredients_cups: [
      { name: 'Fish fillet', gms: 80, cups: '⅓ cup' },
      { name: 'Whole wheat toast', gms: 40, cups: '2 slices' },
      { name: 'Lemon', gms: 10, cups: '½ small' },
    ],
    steps: [
      { step: 1, instruction: 'Pan-fry fish with lemon for 4-5 minutes' },
      { step: 2, instruction: 'Toast bread' },
      { step: 3, instruction: 'Serve fish on toast' },
    ],
  },
  {
    id: 'midnight-nonveg-3',
    name: 'Chicken Snack',
    mealTime: 'midnight',
    diet: 'non-veg',
    image: '/images/meals/chicken-snack.jpg',
    nutritionTags: ['Protein', 'Light', 'Satisfying'],
    benefit: 'Simple grilled chicken pieces — pure protein',
    personaNote: 'Light protein option for late-night munch',
    ingredients_gms: [
      { name: 'Chicken breast', gms: 80, cups: '⅓ cup' },
      { name: 'Lemon', gms: 10, cups: '½ small' },
      { name: 'Salt and pepper', gms: 0, cups: 'to taste' },
    ],
    ingredients_cups: [
      { name: 'Chicken breast', gms: 80, cups: '⅓ cup' },
      { name: 'Lemon', gms: 10, cups: '½ small' },
      { name: 'Salt and pepper', gms: 0, cups: 'to taste' },
    ],
    steps: [
      { step: 1, instruction: 'Cube chicken breast' },
      { step: 2, instruction: 'Season and grill or pan-fry for 4-5 minutes' },
      { step: 3, instruction: 'Squeeze lemon and serve' },
    ],
  },
]

function getMealsForCriteria(
  mealTime: string,
  diet: string
): Meal[] {
  const allMeals: Meal[] = []

  if (mealTime === 'breakfast') {
    allMeals.push(
      ...breakfastVegMeals,
      ...breakfastNonVegMeals
    )
  } else if (mealTime === 'lunch') {
    allMeals.push(
      ...lunchVegMeals,
      ...lunchNonVegMeals
    )
  } else if (mealTime === 'dinner') {
    allMeals.push(
      ...dinnerVegMeals,
      ...dinnerNonVegMeals
    )
  } else if (mealTime === 'midnight') {
    allMeals.push(
      ...midnightVegMeals,
      ...midnightNonVegMeals
    )
  }

  // Filter by diet
  const filtered = allMeals.filter((meal) => {
    if (diet === 'veg') return meal.diet === 'veg'
    if (diet === 'non-veg') return meal.diet === 'non-veg' || meal.diet === 'egg'
    if (diet === 'egg') return meal.diet === 'egg' || meal.diet === 'veg'
    return true
  })

  // Shuffle and return top 3
  const shuffled = filtered.sort(() => Math.random() - 0.5)
  return shuffled.slice(0, 3)
}

export function getMealSuggestions(
  mealTime: string,
  diet: string
): Meal[] {
  return getMealsForCriteria(mealTime, diet)
}

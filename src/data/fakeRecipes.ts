export type FakeIngredient = {
  name: string
  quantity: number | null
  unit: string | null
}

export type FakeRecipe = {
  id: string
  title: string
  description: string | null
  cookingTimeMinutes: number | null
  difficulty: 'Easy' | 'Medium' | 'Hard'
  servings: number
  diet: string[]
  ingredients: FakeIngredient[]
  plannedAt?: string
}

export const FAKE_RECIPES: FakeRecipe[] = [
  {
    id: 'r13',
    title: 'Palak Paneer',
    description: 'Paneer in a smooth spinach sauce.',
    cookingTimeMinutes: 40,
    difficulty: 'Medium',
    servings: 4,
    diet: ['Vegetarian', 'Gluten-free'],
    ingredients: [
      { name: 'Spinach', quantity: 0.5, unit: 'kg' },
      { name: 'Paneer', quantity: 250, unit: 'g' },
      { name: 'Onion', quantity: 1, unit: 'piece' },
      { name: 'Garlic', quantity: 3, unit: 'clove' },
      { name: 'Green chilli', quantity: 1, unit: 'piece' },
      { name: 'Garam masala', quantity: 1, unit: 'tsp' },
      { name: 'Ghee', quantity: 20, unit: 'g' },
    ],
  },
  {
    id: 'r25',
    title: 'Black Bean Tacos',
    description: 'Corn tacos with spiced beans and crisp lettuce.',
    cookingTimeMinutes: 20,
    difficulty: 'Easy',
    servings: 3,
    diet: ['Vegan', 'Dairy-free', 'Gluten-free'],
    ingredients: [
      { name: 'Corn tortilla', quantity: 6, unit: 'piece' },
      { name: 'Black beans', quantity: 400, unit: 'g' },
      { name: 'Avocado', quantity: 1, unit: 'piece' },
      { name: 'Lettuce', quantity: 0.5, unit: 'piece' },
      { name: 'Lime', quantity: 1, unit: 'piece' },
      { name: 'Paprika', quantity: 1, unit: 'tsp' },
      { name: 'Cumin', quantity: 1, unit: 'tsp' },
    ],
  },
  {
    id: 'r12',
    title: 'Chickpea Curry',
    description: 'Chickpeas in a thick tomato and onion sauce.',
    cookingTimeMinutes: 35,
    difficulty: 'Easy',
    servings: 4,
    diet: ['Vegan', 'Dairy-free', 'Gluten-free'],
    ingredients: [
      { name: 'Chickpeas', quantity: 480, unit: 'g' },
      { name: 'Chopped tomatoes', quantity: 400, unit: 'g' },
      { name: 'Onion', quantity: 2, unit: 'piece' },
      { name: 'Garlic', quantity: 3, unit: 'clove' },
      { name: 'Ginger', quantity: 15, unit: 'g' },
      { name: 'Garam masala', quantity: 2, unit: 'tsp' },
      { name: 'Vegetable oil', quantity: 2, unit: 'tbsp' },
    ],
    plannedAt: 'Wed lunch',
  },
  {
    id: 'r08',
    title: 'Mango Yogurt Bowl',
    description: null,
    cookingTimeMinutes: 5,
    difficulty: 'Easy',
    servings: 1,
    diet: ['Vegetarian', 'Gluten-free'],
    ingredients: [
      { name: 'Plain yogurt', quantity: 200, unit: 'g' },
      { name: 'Mango', quantity: 1, unit: 'piece' },
      { name: 'Almonds', quantity: 20, unit: 'g' },
      { name: 'Honey', quantity: 1, unit: 'tbsp' },
    ],
  },
  {
    id: 'r27',
    title: 'Aubergine and Coconut Curry',
    description: 'A mild curry with soft aubergine.',
    cookingTimeMinutes: null,
    difficulty: 'Medium',
    servings: 4,
    diet: ['Vegan', 'Dairy-free', 'Gluten-free'],
    ingredients: [
      { name: 'Aubergine', quantity: 2, unit: 'piece' },
      { name: 'Coconut milk', quantity: 400, unit: 'ml' },
      { name: 'Onion', quantity: 1, unit: 'piece' },
      { name: 'Garlic', quantity: 3, unit: 'clove' },
      { name: 'Ginger', quantity: 15, unit: 'g' },
      { name: 'Turmeric', quantity: 1, unit: 'tsp' },
      { name: 'Vegetable oil', quantity: 3, unit: 'tbsp' },
      { name: 'Basmati rice', quantity: 300, unit: 'g' },
    ],
    plannedAt: 'Sun dinner',
  },
  {
    id: 'r28',
    title:
      'Slow-Roasted Chicken Thighs with Paprika Potatoes, Charred Red Peppers and Lemon Yogurt Sauce',
    description: 'A relaxed weekend dinner that mostly cooks itself.',
    cookingTimeMinutes: 95,
    difficulty: 'Medium',
    servings: 4,
    diet: ['Gluten-free'],
    ingredients: [
      { name: 'Chicken thigh', quantity: 1, unit: 'kg' },
      { name: 'Potato', quantity: 1, unit: 'kg' },
      { name: 'Red pepper', quantity: 3, unit: 'piece' },
      { name: 'Paprika', quantity: 1, unit: 'tbsp' },
      { name: 'Olive oil', quantity: 4, unit: 'tbsp' },
      { name: 'Lemon', quantity: 1, unit: 'piece' },
      { name: 'Plain yogurt', quantity: 200, unit: 'g' },
      { name: 'Garlic', quantity: 4, unit: 'clove' },
    ],
    plannedAt: 'Sat dinner',
  },
]

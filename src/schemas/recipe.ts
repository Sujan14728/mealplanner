import { z } from 'zod'

export const MEAL_TYPES = ['breakfast', 'lunch', 'dinner'] as const
export const DIETS = ['vegetarian', 'vegan', 'dairy-free', 'gluten-free'] as const
export const DIFFICULTIES = ['easy', 'medium', 'hard'] as const
export const UNITS = ['g', 'kg', 'ml', 'l', 'tsp', 'tbsp', 'piece', 'slice', 'clove'] as const

export const CATEGORIES = [
  'Vegetables',
  'Fruit',
  'Dairy & eggs',
  'Meat & fish',
  'Pantry',
  'Spices',
  'Bakery',
] as const

export const mealTypeSchema = z.enum(MEAL_TYPES)
export const dietSchema = z.enum(DIETS)
export const difficultySchema = z.enum(DIFFICULTIES)
export const unitSchema = z.enum(UNITS)

export const ingredientSchema = z.object({
  name: z.string().min(1),
  quantity: z.number().positive().nullable(),
  unit: unitSchema.nullable(),
  category: z.string().min(1),
})

export const recipeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().nullable(),
  mealTypes: z.array(mealTypeSchema).min(1),
  diet: z.array(dietSchema),
  cookingTimeMinutes: z.number().int().nonnegative().nullable(),
  difficulty: difficultySchema,
  servings: z.number().int().positive(),
  ingredients: z.array(ingredientSchema),
})

export type MealType = z.infer<typeof mealTypeSchema>
export type Diet = z.infer<typeof dietSchema>
export type Difficulty = z.infer<typeof difficultySchema>
export type Unit = z.infer<typeof unitSchema>
export type Ingredient = z.infer<typeof ingredientSchema>
export type Recipe = z.infer<typeof recipeSchema>

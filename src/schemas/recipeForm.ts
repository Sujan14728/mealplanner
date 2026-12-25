import { z } from 'zod'

import { CUSTOM_ID_PREFIX } from '@/lib/customRecipe'
import {
  difficultySchema,
  dietSchema,
  mealTypeSchema,
  recipeSchema,
  unitSchema,
  type Recipe,
} from '@/schemas/recipe'

type NumberRules = { min: number; max: number; integer?: boolean; required?: boolean }

const numberField = (label: string, { min, max, integer = false, required = false }: NumberRules) =>
  z
    .string()
    .trim()
    .superRefine((value, ctx) => {
      const fail = (message: string) => ctx.addIssue({ code: 'custom', message })

      if (value === '') {
        if (required) fail(`${label} is required`)
        return
      }

      const number = Number(value.replace(',', '.'))
      if (!Number.isFinite(number)) return fail(`${label} must be a number`)
      if (integer && !Number.isInteger(number)) return fail(`${label} must be a whole number`)
      if (number < min) return fail(`${label} must be at least ${min}`)
      if (number > max) return fail(`${label} must be at most ${max}`)
    })

const ingredientFormSchema = z
  .object({
    name: z.string().trim().min(1, 'Name is required').max(60, 'Name is too long'),
    quantity: numberField('Amount', { min: 0.01, max: 100000 }),
    unit: z.union([unitSchema, z.literal('')]),
    category: z.string().min(1, 'Choose a category'),
  })
  .superRefine((row, ctx) => {
    if (row.unit && row.quantity === '') {
      ctx.addIssue({
        code: 'custom',
        path: ['quantity'],
        message: 'Add an amount or clear the unit',
      })
    }
  })

export const recipeFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title needs at least 3 characters')
    .max(100, 'Title is too long'),
  description: z.string().trim().max(300, 'Keep the description under 300 characters'),
  cookingTimeMinutes: numberField('Time', { min: 0, max: 1440, integer: true }),
  difficulty: difficultySchema,
  servings: numberField('Servings', { min: 1, max: 50, integer: true, required: true }),
  mealTypes: z.array(mealTypeSchema).min(1, 'Choose at least one meal type'),
  diet: z.array(dietSchema),
  ingredients: z
    .array(ingredientFormSchema)
    .min(1, 'Add at least one ingredient')
    .superRefine((rows, ctx) => {
      const seen = new Set<string>()
      rows.forEach((row, index) => {
        const key = row.name.trim().toLowerCase()
        if (!key) return
        if (seen.has(key)) {
          ctx.addIssue({
            code: 'custom',
            path: [index, 'name'],
            message: 'This ingredient is already in the list',
          })
        }
        seen.add(key)
      })
    }),
})

export const createRecipeFormSchema = (takenTitles: string[]) =>
  recipeFormSchema.superRefine((values, ctx) => {
    const title = values.title.trim().toLowerCase()
    if (title && takenTitles.some((taken) => taken.trim().toLowerCase() === title)) {
      ctx.addIssue({
        code: 'custom',
        path: ['title'],
        message: 'A recipe with this title already exists',
      })
    }
  })

export type RecipeFormValues = z.infer<typeof recipeFormSchema>

export const EMPTY_INGREDIENT: RecipeFormValues['ingredients'][number] = {
  name: '',
  quantity: '',
  unit: '',
  category: '',
}

export const DEFAULT_RECIPE_FORM: RecipeFormValues = {
  title: '',
  description: '',
  cookingTimeMinutes: '',
  difficulty: 'easy',
  servings: '2',
  mealTypes: [],
  diet: [],
  ingredients: [EMPTY_INGREDIENT],
}

const toNumber = (value: string) => Number(value.replace(',', '.'))

export const toFormValues = (recipe: Recipe): RecipeFormValues => ({
  title: recipe.title,
  description: recipe.description ?? '',
  cookingTimeMinutes: recipe.cookingTimeMinutes === null ? '' : String(recipe.cookingTimeMinutes),
  difficulty: recipe.difficulty,
  servings: String(recipe.servings),
  mealTypes: recipe.mealTypes,
  diet: recipe.diet,
  ingredients: recipe.ingredients.map((ingredient) => ({
    name: ingredient.name,
    quantity: ingredient.quantity === null ? '' : String(ingredient.quantity),
    unit: ingredient.unit ?? '',
    category: ingredient.category,
  })),
})

export const toRecipe = (
  values: RecipeFormValues,
  id = `${CUSTOM_ID_PREFIX}${crypto.randomUUID()}`,
): Recipe =>
  recipeSchema.parse({
    id,
    title: values.title.trim(),
    description: values.description.trim() || null,
    mealTypes: values.mealTypes,
    diet: values.diet,
    cookingTimeMinutes:
      values.cookingTimeMinutes === '' ? null : toNumber(values.cookingTimeMinutes),
    difficulty: values.difficulty,
    servings: toNumber(values.servings),
    ingredients: values.ingredients.map((row) => {
      const quantity = row.quantity === '' ? null : toNumber(row.quantity)
      return {
        name: row.name.trim(),
        quantity,
        unit: quantity === null ? null : row.unit || null,
        category: row.category,
      }
    }),
  })

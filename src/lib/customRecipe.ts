import type { Recipe } from '@/schemas/recipe'

export const CUSTOM_ID_PREFIX = 'custom-'

export const isCustomRecipe = (recipe: Recipe) => recipe.id.startsWith(CUSTOM_ID_PREFIX)

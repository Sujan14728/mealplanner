import { createContext } from 'react'

import type { useRecipes } from '@/hooks/useRecipes'
import type { Recipe } from '@/schemas/recipe'

export type RecipesContextValue = ReturnType<typeof useRecipes> & {
  recipes: Recipe[]
  addRecipe: (recipe: Recipe) => void
  updateRecipe: (recipe: Recipe) => void
  deleteRecipe: (id: string) => void
}

export const RecipesContext = createContext<RecipesContextValue | null>(null)

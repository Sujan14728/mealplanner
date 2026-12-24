import { createContext } from 'react'

import type { useRecipes } from '@/hooks/useRecipes'
import type { Recipe } from '@/schemas/recipe'

export type RecipesContextValue = ReturnType<typeof useRecipes> & {
  addRecipe: (recipe: Recipe) => void
}

export const RecipesContext = createContext<RecipesContextValue | null>(null)

import { useState, type ReactNode } from 'react'

import { RecipesContext, type RecipesContextValue } from '@/context/recipesContext'
import { useRecipes } from '@/hooks/useRecipes'
import type { Recipe } from '@/schemas/recipe'

export const RecipesProvider = ({ children }: { children: ReactNode }) => {
  const loaded = useRecipes()
  const [custom, setCustom] = useState<Recipe[]>([])

  const addRecipe = (recipe: Recipe) => setCustom((current) => [...current, recipe])

  const value: RecipesContextValue =
    loaded.status === 'success'
      ? { ...loaded, recipes: [...loaded.recipes, ...custom], addRecipe }
      : { ...loaded, addRecipe }

  return <RecipesContext value={value}>{children}</RecipesContext>
}

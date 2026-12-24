import { useEffect, useState, type ReactNode } from 'react'

import { RecipesContext, type RecipesContextValue } from '@/context/recipesContext'
import { useRecipes } from '@/hooks/useRecipes'
import { loadStored, saveStored } from '@/lib/storage'
import type { Recipe } from '@/schemas/recipe'
import { storedRecipesSchema } from '@/schemas/stored'

export const RecipesProvider = ({ children }: { children: ReactNode }) => {
  const loaded = useRecipes()
  const [custom, setCustom] = useState<Recipe[]>(() =>
    loadStored('custom-recipes', storedRecipesSchema, []),
  )

  useEffect(() => {
    saveStored('custom-recipes', custom)
  }, [custom])

  const addRecipe = (recipe: Recipe) => setCustom((current) => [...current, recipe])

  const value: RecipesContextValue =
    loaded.status === 'success'
      ? { ...loaded, recipes: [...loaded.recipes, ...custom], addRecipe }
      : { ...loaded, addRecipe }

  return <RecipesContext value={value}>{children}</RecipesContext>
}

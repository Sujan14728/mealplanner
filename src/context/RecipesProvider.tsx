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

  const updateRecipe = (recipe: Recipe) =>
    setCustom((current) => current.map((item) => (item.id === recipe.id ? recipe : item)))

  const deleteRecipe = (id: string) =>
    setCustom((current) => current.filter((item) => item.id !== id))

  const value: RecipesContextValue =
    loaded.status === 'success'
      ? {
          ...loaded,
          recipes: [...loaded.recipes, ...custom],
          addRecipe,
          updateRecipe,
          deleteRecipe,
        }
      : { ...loaded, addRecipe, updateRecipe, deleteRecipe }

  return <RecipesContext value={value}>{children}</RecipesContext>
}

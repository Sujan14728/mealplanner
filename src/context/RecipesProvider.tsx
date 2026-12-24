import type { ReactNode } from 'react'

import { RecipesContext } from '@/context/recipesContext'
import { useRecipes } from '@/hooks/useRecipes'

export const RecipesProvider = ({ children }: { children: ReactNode }) => {
  const recipes = useRecipes()
  return <RecipesContext value={recipes}>{children}</RecipesContext>
}

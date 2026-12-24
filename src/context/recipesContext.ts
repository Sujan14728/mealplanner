import { createContext } from 'react'

import type { useRecipes } from '@/hooks/useRecipes'

export type RecipesContextValue = ReturnType<typeof useRecipes>

export const RecipesContext = createContext<RecipesContextValue | null>(null)

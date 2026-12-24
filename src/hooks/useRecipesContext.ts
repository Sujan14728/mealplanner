import { useContext } from 'react'

import { RecipesContext } from '@/context/recipesContext'

export const useRecipesContext = () => {
  const value = useContext(RecipesContext)
  if (!value) throw new Error('useRecipesContext must be used inside RecipesProvider')
  return value
}

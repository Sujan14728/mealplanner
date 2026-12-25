import { useRecipesContext } from '@/hooks/useRecipesContext'

export const useRecipeLookup = () => {
  const state = useRecipesContext()
  return (id: string) => state.recipes.find((recipe) => recipe.id === id)
}

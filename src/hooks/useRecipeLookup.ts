import { useRecipesContext } from '@/hooks/useRecipesContext'

export const useRecipeLookup = () => {
  const state = useRecipesContext()
  return (id: string) =>
    state.status === 'success' ? state.recipes.find((recipe) => recipe.id === id) : undefined
}

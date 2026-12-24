import { usePlan } from '@/hooks/usePlan'
import { useWorkspace } from '@/hooks/useWorkspace'

export const useAddToPlan = () => {
  const { placeRecipe } = usePlan()
  const { isDesktop, closePanel } = useWorkspace()

  return (recipeId: string) => {
    placeRecipe(recipeId)
    if (!isDesktop) closePanel()
  }
}

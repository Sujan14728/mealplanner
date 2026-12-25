import { usePlan } from '@/hooks/usePlan'
import { useWorkspace } from '@/hooks/useWorkspace'

export const useAddToPlan = () => {
  const { placeRecipe } = usePlan()
  const { isDesktop, closePanel } = useWorkspace()

  return (recipeId: string) => {
    const placed = placeRecipe(recipeId)
    if (placed && !isDesktop) closePanel()
  }
}

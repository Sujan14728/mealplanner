import { RecipesPanel } from '@/components/recipes/RecipesPanel'
import { ShoppingPanel } from '@/components/shopping/ShoppingPanel'
import type { PanelId } from '@/types/workspace'

type PanelContentProps = {
  panel: PanelId
  onNewRecipe: () => void
}

export const PanelContent = ({ panel, onNewRecipe }: PanelContentProps) => {
  return panel === 'recipes' ? <RecipesPanel onNewRecipe={onNewRecipe} /> : <ShoppingPanel />
}

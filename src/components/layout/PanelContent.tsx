import { RecipesPanel } from '@/components/recipes/RecipesPanel'
import { ShoppingPanel } from '@/components/shopping/ShoppingPanel'
import type { PanelId } from '@/types/workspace'

export const PanelContent = ({ panel }: { panel: PanelId }) => {
  return panel === 'recipes' ? <RecipesPanel /> : <ShoppingPanel />
}

import { RecipesPanel } from '@/components/recipes/RecipesPanel'
import { ShoppingPanel } from '@/components/shopping/ShoppingPanel'
import type { PanelId } from '@/types/workspace'

type PanelContentProps = {
  panel: PanelId
}

export const PanelContent = ({ panel }: PanelContentProps) => {
  return panel === 'recipes' ? <RecipesPanel /> : <ShoppingPanel />
}

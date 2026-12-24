import { createContext } from 'react'

import type { PanelId } from '@/types/workspace'

export type WorkspaceContextValue = {
  panel: PanelId | null
  isDesktop: boolean
  newRecipeOpen: boolean
  setPanel: (panel: PanelId | null) => void
  togglePanel: (panel: PanelId) => void
  closePanel: () => void
  openNewRecipe: () => void
  setNewRecipeOpen: (open: boolean) => void
}

export const WorkspaceContext = createContext<WorkspaceContextValue | null>(null)

import { useState, type ReactNode } from 'react'

import { WorkspaceContext } from '@/context/workspaceContext'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { PanelId } from '@/types/workspace'

export const WorkspaceProvider = ({ children }: { children: ReactNode }) => {
  const [panel, setPanel] = useState<PanelId | null>(null)
  const [newRecipeOpen, setNewRecipeOpen] = useState(false)
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  const togglePanel = (next: PanelId) => {
    setPanel((current) => (current === next ? null : next))
  }

  const closePanel = () => setPanel(null)

  const openNewRecipe = () => {
    if (!isDesktop) setPanel(null)
    setNewRecipeOpen(true)
  }

  return (
    <WorkspaceContext
      value={{
        panel,
        isDesktop,
        newRecipeOpen,
        setPanel,
        togglePanel,
        closePanel,
        openNewRecipe,
        setNewRecipeOpen,
      }}
    >
      {children}
    </WorkspaceContext>
  )
}

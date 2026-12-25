import { useRef, useState, type ReactNode } from 'react'

import { WorkspaceContext } from '@/context/workspaceContext'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { PanelId } from '@/types/workspace'

export const WorkspaceProvider = ({ children }: { children: ReactNode }) => {
  const [panel, setPanelState] = useState<PanelId | null>(null)
  const [newRecipeOpen, setNewRecipeOpenState] = useState(false)
  const [selectedRecipeId, setSelectedRecipeId] = useState<string | null>(null)
  const [editingRecipeId, setEditingRecipeId] = useState<string | null>(null)
  const isDesktop = useMediaQuery('(min-width: 1024px)')
  const openerRef = useRef<HTMLElement | null>(null)

  const rememberOpener = () => {
    const active = document.activeElement
    openerRef.current = active instanceof HTMLElement && active !== document.body ? active : null
  }

  const restoreFocus = () => {
    const opener = openerRef.current
    openerRef.current = null
    const target = opener?.isConnected ? opener : document.getElementById('planner')
    requestAnimationFrame(() => target?.focus())
  }

  const showPanel = (next: PanelId | null) => {
    setPanelState(next)
    if (next !== 'recipes') setSelectedRecipeId(null)
  }

  const setPanel = (next: PanelId | null) => {
    if (next) rememberOpener()
    showPanel(next)
  }

  const togglePanel = (next: PanelId) => {
    if (panel !== next) rememberOpener()
    showPanel(panel === next ? null : next)
  }

  const closePanel = () => {
    showPanel(null)
    restoreFocus()
  }

  const openRecipeDetails = (id: string) => {
    rememberOpener()
    setPanelState('recipes')
    setSelectedRecipeId(id)
  }

  const openNewRecipe = () => {
    rememberOpener()
    if (!isDesktop) showPanel(null)
    setEditingRecipeId(null)
    setNewRecipeOpenState(true)
  }

  const openEditRecipe = (id: string) => {
    rememberOpener()
    if (!isDesktop) showPanel(null)
    setEditingRecipeId(id)
    setNewRecipeOpenState(true)
  }

  const setNewRecipeOpen = (open: boolean) => {
    setNewRecipeOpenState(open)
    if (!open) restoreFocus()
  }

  return (
    <WorkspaceContext
      value={{
        panel,
        isDesktop,
        newRecipeOpen,
        editingRecipeId,
        selectedRecipeId,
        selectRecipe: setSelectedRecipeId,
        openRecipeDetails,
        setPanel,
        togglePanel,
        closePanel,
        openNewRecipe,
        openEditRecipe,
        setNewRecipeOpen,
      }}
    >
      {children}
    </WorkspaceContext>
  )
}

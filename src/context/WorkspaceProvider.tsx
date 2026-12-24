import { useRef, useState, type ReactNode } from 'react'

import { WorkspaceContext } from '@/context/workspaceContext'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import type { PanelId } from '@/types/workspace'

export const WorkspaceProvider = ({ children }: { children: ReactNode }) => {
  const [panel, setPanelState] = useState<PanelId | null>(null)
  const [newRecipeOpen, setNewRecipeOpenState] = useState(false)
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

  const setPanel = (next: PanelId | null) => {
    if (next) rememberOpener()
    setPanelState(next)
  }

  const togglePanel = (next: PanelId) => {
    if (panel !== next) rememberOpener()
    setPanelState((current) => (current === next ? null : next))
  }

  const closePanel = () => {
    setPanelState(null)
    restoreFocus()
  }

  const openNewRecipe = () => {
    rememberOpener()
    if (!isDesktop) setPanelState(null)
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

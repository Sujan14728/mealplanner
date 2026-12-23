import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'

import { SidePanel } from '@/components/layout/SidePanel'
import { TopBar } from '@/components/layout/TopBar'
import { PlannerGrid } from '@/components/planner/PlannerGrid'
import { RecipesPanel } from '@/components/recipes/RecipesPanel'
import { ShoppingPanel } from '@/components/shopping/ShoppingPanel'
import { PANEL_TITLES, type PanelId } from '@/types/workspace'

const App = () => {
  const [panel, setPanel] = useState<PanelId | null>(null)

  const togglePanel = (next: PanelId) => {
    setPanel((current) => (current === next ? null : next))
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-muted/40 flex h-dvh flex-col">
        <TopBar activePanel={panel} onTogglePanel={togglePanel} />

        <div className="flex min-h-0 flex-1">
          <main className="min-w-0 flex-1 overflow-auto p-6">
            <h2 className="mb-4 text-2xl font-semibold tracking-tight">This week’s plan</h2>
            <PlannerGrid />
          </main>

          <AnimatePresence initial={false}>
            {panel && (
              <SidePanel title={PANEL_TITLES[panel]} onClose={() => setPanel(null)}>
                {panel === 'recipes' ? <RecipesPanel /> : <ShoppingPanel />}
              </SidePanel>
            )}
          </AnimatePresence>
        </div>
      </div>
    </MotionConfig>
  )
}

export default App

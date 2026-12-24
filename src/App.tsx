import { useState } from 'react'
import { AnimatePresence, MotionConfig } from 'motion/react'

import { BottomNav } from '@/components/layout/BottomNav'
import { BottomSheet } from '@/components/layout/BottomSheet'
import { PanelContent } from '@/components/layout/PanelContent'
import { SidePanel } from '@/components/layout/SidePanel'
import { TopBar } from '@/components/layout/TopBar'
import { MobilePlanner } from '@/components/planner/MobilePlanner'
import { PlannerGrid } from '@/components/planner/PlannerGrid'
import { useMediaQuery } from '@/hooks/useMediaQuery'
import { PANEL_TITLES, type PanelId } from '@/types/workspace'

const App = () => {
  const [panel, setPanel] = useState<PanelId | null>(null)
  const isDesktop = useMediaQuery('(min-width: 1024px)')

  const togglePanel = (next: PanelId) => {
    setPanel((current) => (current === next ? null : next))
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-muted/40 flex h-dvh flex-col">
        <TopBar activePanel={panel} onTogglePanel={togglePanel} />

        <div className="flex min-h-0 flex-1">
          <main className="min-w-0 flex-1 overflow-auto p-4 lg:p-6">
            {isDesktop ? (
              <>
                <h2 className="mb-4 text-2xl font-semibold tracking-tight">This week’s plan</h2>
                <PlannerGrid />
              </>
            ) : (
              <MobilePlanner />
            )}
          </main>

          {isDesktop && (
            <AnimatePresence initial={false}>
              {panel && (
                <SidePanel title={PANEL_TITLES[panel]} onClose={() => setPanel(null)}>
                  <PanelContent panel={panel} />
                </SidePanel>
              )}
            </AnimatePresence>
          )}
        </div>

        {!isDesktop && (
          <>
            <BottomNav activePanel={panel} onSelect={setPanel} />
            <BottomSheet panel={panel} onClose={() => setPanel(null)} />
          </>
        )}
      </div>
    </MotionConfig>
  )
}

export default App

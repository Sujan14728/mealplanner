import { AnimatePresence, MotionConfig } from 'motion/react'

import { BottomNav } from '@/components/layout/BottomNav'
import { BottomSheet } from '@/components/layout/BottomSheet'
import { PanelContent } from '@/components/layout/PanelContent'
import { SidePanel } from '@/components/layout/SidePanel'
import { TopBar } from '@/components/layout/TopBar'
import { MobilePlanner } from '@/components/planner/MobilePlanner'
import { MoveBanner } from '@/components/planner/MoveBanner'
import { PlannerDnd } from '@/components/planner/PlannerDnd'
import { PlannerGrid } from '@/components/planner/PlannerGrid'
import { Toaster } from '@/components/ui/sonner'
import { RemoveZone } from '@/components/planner/RemoveZone'
import { NewRecipeDialog } from '@/components/recipes/NewRecipeDialog'
import { usePlan } from '@/hooks/usePlan'
import { useWorkspace } from '@/hooks/useWorkspace'
import { ALL_SLOTS } from '@/lib/week'
import { PANEL_TITLES } from '@/types/workspace'

const App = () => {
  const { panel, isDesktop, closePanel } = useWorkspace()
  const { plannedCount } = usePlan()

  return (
    <MotionConfig reducedMotion="user">
      <PlannerDnd>
        <div className="bg-muted/40 flex h-dvh flex-col">
          <TopBar />

          <div className="flex min-h-0 flex-1">
            <main className="min-w-0 flex-1 overflow-auto p-4 lg:p-6">
              <MoveBanner />
              {isDesktop ? (
                <>
                  <div className="mb-4 flex items-baseline justify-between">
                    <h2 className="text-2xl font-semibold tracking-tight">This week’s plan</h2>
                    <RemoveZone>
                      <span className="text-muted-foreground">
                        {plannedCount} of {ALL_SLOTS.length} meals planned
                      </span>
                    </RemoveZone>
                  </div>
                  <PlannerGrid />
                </>
              ) : (
                <MobilePlanner />
              )}
            </main>

            {isDesktop && (
              <AnimatePresence initial={false}>
                {panel && (
                  <SidePanel title={PANEL_TITLES[panel]} onClose={closePanel}>
                    <PanelContent panel={panel} />
                  </SidePanel>
                )}
              </AnimatePresence>
            )}
          </div>

          {!isDesktop && (
            <>
              <BottomNav />
              <BottomSheet />
            </>
          )}

          <NewRecipeDialog />
          <Toaster
            position="bottom-center"
            offset={isDesktop ? 24 : 88}
            mobileOffset={isDesktop ? 24 : 88}
          />
        </div>
      </PlannerDnd>
    </MotionConfig>
  )
}

export default App

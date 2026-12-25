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
import { PANEL_TITLES } from '@/types/workspace'

const App = () => {
  const { panel, isDesktop, closePanel } = useWorkspace()
  const { plannedCount, slots, isCurrentWeek, weekLabel } = usePlan()

  return (
    <MotionConfig reducedMotion="user">
      <PlannerDnd>
        <div className="bg-muted/40 flex h-dvh flex-col">
          <a
            href="#planner"
            className="bg-primary text-primary-foreground sr-only z-50 rounded-lg px-4 py-2 text-sm font-medium focus:not-sr-only focus:absolute focus:top-2 focus:left-2"
          >
            Skip to planner
          </a>
          <TopBar />

          <div className="flex min-h-0 flex-1">
            <main
              id="planner"
              tabIndex={-1}
              className="min-w-0 flex-1 overflow-auto p-4 outline-none lg:p-6"
            >
              <MoveBanner />
              {isDesktop ? (
                <>
                  <div className="mb-4 flex items-baseline justify-between">
                    <h2 className="text-2xl font-semibold tracking-tight">
                      {isCurrentWeek ? 'This week’s plan' : `Plan for ${weekLabel}`}
                    </h2>
                    <RemoveZone>
                      <span className="text-muted-foreground">
                        {plannedCount} of {slots.length} meals planned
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

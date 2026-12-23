import { TopBar } from '@/components/layout/TopBar'
import { PlannerGrid } from '@/components/planner/PlannerGrid'

const App = () => {
  return (
    <div className="bg-muted/40 flex h-dvh flex-col">
      <TopBar />

      <main className="min-h-0 flex-1 overflow-auto p-6">
        <h2 className="mb-4 text-2xl font-semibold tracking-tight">This week’s plan</h2>
        <PlannerGrid />
      </main>
    </div>
  )
}

export default App

import { PlannerSlot } from '@/components/planner/PlannerSlot'
import { cn } from '@/lib/utils'

// Temporary layout-only data. Real data comes in a later step.
const DAYS = [
  { name: 'Mon', date: 21 },
  { name: 'Tue', date: 22 },
  { name: 'Wed', date: 23 },
  { name: 'Thu', date: 24 },
  { name: 'Fri', date: 25 },
  { name: 'Sat', date: 26 },
  { name: 'Sun', date: 27 },
]
const TODAY = 'Thu'

const MEALS = ['Breakfast', 'Lunch', 'Dinner']

const FAKE_PLAN: Record<string, { title: string; meta: string }> = {
  'Mon-Breakfast': { title: 'Banana Oat Pancakes', meta: '20 min · 2 serv' },
  'Mon-Dinner': { title: 'Spaghetti Bolognese', meta: '50 min · 4 serv' },
  'Tue-Lunch': { title: 'Greek Salad', meta: '15 min · 2 serv' },
  'Wed-Lunch': { title: 'Chickpea Curry', meta: '35 min · 4 serv' },
  'Sat-Dinner': {
    title:
      'Slow-Roasted Chicken Thighs with Paprika Potatoes, Charred Red Peppers and Lemon Yogurt Sauce',
    meta: '1 h 35 min · 4 serv',
  },
  'Sun-Dinner': { title: 'Aubergine and Coconut Curry', meta: 'Time not set · 4 serv' },
}

const MealRow = ({ meal }: { meal: string }) => {
  return (
    <>
      <div className="text-muted-foreground pt-2.5 text-sm font-semibold">{meal}</div>
      {DAYS.map((day) => {
        const entry = FAKE_PLAN[`${day.name}-${meal}`]
        return (
          <PlannerSlot
            key={day.name}
            title={entry?.title}
            meta={entry?.meta}
            ariaLabel={
              entry
                ? `${day.name} ${meal}: ${entry.title}`
                : `Add ${meal.toLowerCase()} on ${day.name}`
            }
          />
        )
      })}
    </>
  )
}

export const PlannerGrid = () => {
  return (
    <div className="-m-1 overflow-x-auto p-1">
      <div className="grid min-w-[56rem] grid-cols-[5rem_repeat(7,minmax(0,1fr))] gap-2">
        {/* Header row: one empty corner cell, then the 7 days */}
        <div />
        {DAYS.map((day) => (
          <div
            key={day.name}
            className={cn(
              'flex h-11 items-center justify-center gap-1.5 rounded-lg text-sm font-semibold',
              day.name === TODAY ? 'bg-primary text-primary-foreground' : 'bg-card border',
            )}
          >
            <span>{day.name}</span>
            <span className="tabular-nums opacity-80">{day.date}</span>
          </div>
        ))}

        {/* One row per meal: a label cell, then 7 slots */}
        {MEALS.map((meal) => (
          <MealRow key={meal} meal={meal} />
        ))}
      </div>
    </div>
  )
}

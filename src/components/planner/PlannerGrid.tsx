import { PlannerSlot } from '@/components/planner/PlannerSlot'
import { DAYS, FAKE_PLAN, MEALS, TODAY } from '@/data/fakePlan'
import { cn } from '@/lib/utils'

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

        {MEALS.map((meal) => (
          <MealRow key={meal} meal={meal} />
        ))}
      </div>
    </div>
  )
}

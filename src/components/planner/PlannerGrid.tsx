import { PlannerSlot } from '@/components/planner/PlannerSlot'
import { capitalize } from '@/lib/format'
import { cn } from '@/lib/utils'
import { DAYS, MEALS, slotKey, TODAY } from '@/lib/week'
import type { MealType } from '@/schemas/recipe'

const MealRow = ({ meal }: { meal: MealType }) => {
  return (
    <>
      <div className="text-muted-foreground pt-2.5 text-sm font-semibold">{capitalize(meal)}</div>
      {DAYS.map((day) => (
        <PlannerSlot key={day.name} slot={slotKey(day.name, meal)} />
      ))}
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

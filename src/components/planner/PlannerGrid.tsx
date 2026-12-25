import { MealLabel } from '@/components/planner/MealLabel'
import { PlannerSlot } from '@/components/planner/PlannerSlot'
import { cn } from '@/lib/utils'
import { usePlan } from '@/hooks/usePlan'
import { MEALS, slotKey, TODAY_KEY } from '@/lib/week'
import type { MealType } from '@/schemas/recipe'

const MealRow = ({ meal }: { meal: MealType }) => {
  const { days } = usePlan()
  return (
    <>
      <div className="pt-2">
        <MealLabel meal={meal} />
      </div>
      {days.map((day) => (
        <PlannerSlot key={day.key} slot={slotKey(day.key, meal)} />
      ))}
    </>
  )
}

export const PlannerGrid = () => {
  const { days } = usePlan()
  return (
    <div className="-m-1 overflow-x-auto p-1">
      <div className="grid min-w-[58.5rem] grid-cols-[6.5rem_repeat(7,minmax(0,1fr))] gap-2">
        <div />
        {days.map((day) => (
          <div
            key={day.key}
            className={cn(
              'flex h-11 items-center justify-center gap-1.5 rounded-lg text-sm font-semibold',
              day.key === TODAY_KEY ? 'bg-primary text-primary-foreground' : 'bg-card border',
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

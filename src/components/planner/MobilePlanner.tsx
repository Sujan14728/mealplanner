import { ExportButton } from '@/components/export/ExportButton'
import { RemoveZone } from '@/components/planner/RemoveZone'
import { MealLabel } from '@/components/planner/MealLabel'
import { PlannerSlot } from '@/components/planner/PlannerSlot'
import { Button } from '@/components/ui/button'
import { usePlan } from '@/hooks/usePlan'
import { MEALS, slotKey } from '@/lib/week'

export const MobilePlanner = () => {
  const { plan, days, selectedDay, setSelectedDay } = usePlan()

  const day = days.find((d) => d.key === selectedDay) ?? days[0]
  const plannedCount = MEALS.filter((meal) => plan[slotKey(day.key, meal)]).length

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-1">
        {days.map((d) => (
          <Button
            key={d.key}
            variant={d.key === selectedDay ? 'default' : 'outline'}
            aria-pressed={d.key === selectedDay}
            className="h-16 flex-col gap-0.5 px-0"
            onClick={() => setSelectedDay(d.key)}
          >
            <span className="text-xs">{d.name}</span>
            <span className="text-base font-bold tabular-nums">{d.date}</span>
          </Button>
        ))}
      </div>

      <div className="flex items-baseline justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">
          {day.fullName} {day.date}
        </h2>
        <div className="flex items-center gap-2">
          <RemoveZone>
            <span className="text-muted-foreground">
              {plannedCount} of {MEALS.length} planned
            </span>
          </RemoveZone>
          <ExportButton className="sm:hidden" />
        </div>
      </div>

      {MEALS.map((meal) => (
        <section key={meal} className="space-y-1.5">
          <h3>
            <MealLabel meal={meal} />
          </h3>
          <PlannerSlot slot={slotKey(day.key, meal)} />
        </section>
      ))}
    </div>
  )
}

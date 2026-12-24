import { RemoveZone } from '@/components/planner/RemoveZone'
import { PlannerSlot } from '@/components/planner/PlannerSlot'
import { Button } from '@/components/ui/button'
import { usePlan } from '@/hooks/usePlan'
import { capitalize } from '@/lib/format'
import { DAYS, MEALS, slotKey } from '@/lib/week'

export const MobilePlanner = () => {
  const { plan, selectedDay, setSelectedDay } = usePlan()

  const day = DAYS.find((d) => d.name === selectedDay) ?? DAYS[0]
  const plannedCount = MEALS.filter((meal) => plan[slotKey(day.name, meal)]).length

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-1">
        {DAYS.map((d) => (
          <Button
            key={d.name}
            variant={d.name === selectedDay ? 'default' : 'outline'}
            aria-pressed={d.name === selectedDay}
            aria-label={`${d.fullName} ${d.date}`}
            className="h-16 flex-col gap-0.5 px-0"
            onClick={() => setSelectedDay(d.name)}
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
        <RemoveZone>
          <span className="text-muted-foreground">
            {plannedCount} of {MEALS.length} planned
          </span>
        </RemoveZone>
      </div>

      {MEALS.map((meal) => (
        <section key={meal} className="space-y-1.5">
          <h3 className="text-muted-foreground text-sm font-semibold">{capitalize(meal)}</h3>
          <PlannerSlot slot={slotKey(day.name, meal)} />
        </section>
      ))}
    </div>
  )
}

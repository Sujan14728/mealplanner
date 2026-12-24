import { useState } from 'react'

import { PlannerSlot } from '@/components/planner/PlannerSlot'
import { Button } from '@/components/ui/button'
import { DAYS, FAKE_PLAN, MEALS, TODAY } from '@/data/fakePlan'

export const MobilePlanner = () => {
  const [selected, setSelected] = useState(TODAY)

  const day = DAYS.find((d) => d.name === selected) ?? DAYS[0]
  const plannedCount = MEALS.filter((meal) => FAKE_PLAN[`${day.name}-${meal}`]).length

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-7 gap-1">
        {DAYS.map((d) => (
          <Button
            key={d.name}
            variant={d.name === selected ? 'default' : 'outline'}
            aria-pressed={d.name === selected}
            aria-label={`${d.fullName} ${d.date}`}
            className="h-16 flex-col gap-0.5 px-0"
            onClick={() => setSelected(d.name)}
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
        <span className="text-muted-foreground text-sm">
          {plannedCount} of {MEALS.length} planned
        </span>
      </div>

      {MEALS.map((meal) => {
        const entry = FAKE_PLAN[`${day.name}-${meal}`]
        return (
          <section key={meal} className="space-y-1.5">
            <h3 className="text-muted-foreground text-sm font-semibold">{meal}</h3>
            <PlannerSlot
              title={entry?.title}
              meta={entry?.meta}
              ariaLabel={
                entry
                  ? `${day.fullName} ${meal}: ${entry.title}`
                  : `Add ${meal.toLowerCase()} on ${day.fullName}`
              }
            />
          </section>
        )
      })}
    </div>
  )
}

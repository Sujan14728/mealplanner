import { useCallback, useReducer, useState, type ReactNode } from 'react'

import { PlanContext } from '@/context/planContext'
import { countPlanned, firstEmptySlot, planReducer } from '@/lib/planReducer'
import { ALL_SLOTS, dayOf, TODAY, type DayName, type SlotKey } from '@/lib/week'

export const PlanProvider = ({ children }: { children: ReactNode }) => {
  const [plan, dispatch] = useReducer(planReducer, {})
  const [chosenSlot, setChosenSlot] = useState<SlotKey | null>(null)
  const [selectedDay, setSelectedDay] = useState<DayName>(TODAY)
  const [movingFrom, setMovingFrom] = useState<SlotKey | null>(null)

  const targetSlot = chosenSlot ?? firstEmptySlot(plan, selectedDay) ?? ALL_SLOTS[0].key

  const chooseTarget = (slot: SlotKey) => {
    setChosenSlot(slot)
    setSelectedDay(dayOf(slot))
  }

  const placeRecipe = (recipeId: string) => {
    dispatch({ type: 'place', slot: targetSlot, recipeId })
    setChosenSlot(null)
    setSelectedDay(dayOf(targetSlot))
  }

  const removeRecipe = (slot: SlotKey) => dispatch({ type: 'remove', slot })

  const startMove = (slot: SlotKey) => setMovingFrom(slot)

  const cancelMove = useCallback(() => setMovingFrom(null), [])

  const dropOn = (slot: SlotKey) => {
    if (movingFrom) {
      dispatch({ type: 'move', from: movingFrom, to: slot })
      setSelectedDay(dayOf(slot))
    }
    setMovingFrom(null)
  }

  return (
    <PlanContext
      value={{
        plan,
        plannedCount: countPlanned(plan),
        selectedDay,
        setSelectedDay,
        targetSlot,
        chooseTarget,
        placeRecipe,
        removeRecipe,
        movingFrom,
        startMove,
        cancelMove,
        dropOn,
      }}
    >
      {children}
    </PlanContext>
  )
}

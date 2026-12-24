import { createContext } from 'react'

import type { PlanState } from '@/lib/planReducer'
import type { DayName, SlotKey } from '@/lib/week'

export type PlanContextValue = {
  plan: PlanState
  plannedCount: number
  selectedDay: DayName
  setSelectedDay: (day: DayName) => void
  targetSlot: SlotKey
  chooseTarget: (slot: SlotKey) => void
  placeRecipe: (recipeId: string, slot?: SlotKey) => void
  moveRecipe: (from: SlotKey, to: SlotKey) => void
  removeRecipe: (slot: SlotKey) => void
  movingFrom: SlotKey | null
  startMove: (slot: SlotKey) => void
  cancelMove: () => void
  dropOn: (slot: SlotKey) => void
  undoLabel: string | null
  undo: () => void
}

export const PlanContext = createContext<PlanContextValue | null>(null)

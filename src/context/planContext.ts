import { createContext } from 'react'

import type { PlanState } from '@/lib/planReducer'
import type { DateKey, Day, SlotKey, WeekSlot } from '@/lib/week'

export type PlanContextValue = {
  plan: PlanState
  plannedCount: number
  days: Day[]
  slots: WeekSlot[]
  weekStart: DateKey
  weekLabel: string
  isCurrentWeek: boolean
  showPreviousWeek: () => void
  showNextWeek: () => void
  showThisWeek: () => void
  selectedDay: DateKey
  setSelectedDay: (day: DateKey) => void
  targetSlot: SlotKey | null
  chooseTarget: (slot: SlotKey) => void
  placeRecipe: (recipeId: string, slot?: SlotKey) => boolean
  moveRecipe: (from: SlotKey, to: SlotKey) => void
  removeRecipe: (slot: SlotKey) => void
  purgeRecipe: (recipeId: string) => void
  movingFrom: SlotKey | null
  startMove: (slot: SlotKey) => void
  cancelMove: () => void
  dropOn: (slot: SlotKey) => void
  undoLabel: string | null
  undo: () => void
}

export const PlanContext = createContext<PlanContextValue | null>(null)

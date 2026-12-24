import { useCallback, useEffect, useReducer, useState, type ReactNode } from 'react'
import { toast } from 'sonner'

import { PlanContext } from '@/context/planContext'
import { useRecipeLookup } from '@/hooks/useRecipeLookup'
import {
  countPlanned,
  firstEmptySlot,
  historyReducer,
  INITIAL_HISTORY,
  type PlanAction,
} from '@/lib/planReducer'
import { loadStored, saveStored } from '@/lib/storage'
import { storedPlanSchema } from '@/schemas/stored'
import { ALL_SLOTS, dayOf, describeSlot, TODAY, type DayName, type SlotKey } from '@/lib/week'

const isTyping = (target: EventTarget | null) =>
  target instanceof HTMLElement &&
  (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))

export const PlanProvider = ({ children }: { children: ReactNode }) => {
  const [history, dispatch] = useReducer(historyReducer, INITIAL_HISTORY, (initial) => ({
    ...initial,
    present: loadStored('plan', storedPlanSchema, {}),
  }))
  const [chosenSlot, setChosenSlot] = useState<SlotKey | null>(null)
  const [selectedDay, setSelectedDay] = useState<DayName>(TODAY)
  const [movingFrom, setMovingFrom] = useState<SlotKey | null>(null)
  const lookup = useRecipeLookup()

  const plan = history.present

  useEffect(() => {
    saveStored('plan', plan)
  }, [plan])

  const lastEntry = history.past.at(-1)
  const undoLabel = lastEntry?.label ?? null

  const titleAt = (slot: SlotKey) => {
    const id = plan[slot]
    return (id && lookup(id)?.title) || 'Recipe'
  }

  const targetSlot = chosenSlot ?? firstEmptySlot(plan, selectedDay) ?? ALL_SLOTS[0].key

  const runUndo = useCallback((label: string) => {
    dispatch({ type: 'undo' })
    toast.dismiss()
    toast(`Undid: ${label}`)
  }, [])

  const undo = useCallback(() => {
    if (lastEntry) runUndo(lastEntry.label)
  }, [lastEntry, runUndo])

  const apply = (action: PlanAction, label: string) => {
    dispatch({ type: 'apply', action, label })
    toast.dismiss()
    toast(label, { action: { label: 'Undo', onClick: () => runUndo(label) } })
  }

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isUndoKey = event.key.toLowerCase() === 'z' && (event.ctrlKey || event.metaKey)
      if (!isUndoKey || event.shiftKey || isTyping(event.target)) return
      event.preventDefault()
      undo()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [undo])

  const chooseTarget = (slot: SlotKey) => {
    setChosenSlot(slot)
    setSelectedDay(dayOf(slot))
  }

  const placeRecipe = (recipeId: string, slot: SlotKey = targetSlot) => {
    const title = lookup(recipeId)?.title ?? 'Recipe'
    const label = plan[slot]
      ? `Replaced ${titleAt(slot)} with ${title}`
      : `Added ${title} to ${describeSlot(slot)}`
    apply({ type: 'place', slot, recipeId }, label)
    setChosenSlot(null)
    setSelectedDay(dayOf(slot))
  }

  const moveRecipe = (from: SlotKey, to: SlotKey) => {
    if (from === to || !plan[from]) return
    const label = plan[to]
      ? `Swapped ${titleAt(from)} and ${titleAt(to)}`
      : `Moved ${titleAt(from)} to ${describeSlot(to)}`
    apply({ type: 'move', from, to }, label)
    setSelectedDay(dayOf(to))
  }

  const removeRecipe = (slot: SlotKey) => {
    apply({ type: 'remove', slot }, `Removed ${titleAt(slot)} from ${describeSlot(slot)}`)
  }

  const startMove = (slot: SlotKey) => setMovingFrom(slot)

  const cancelMove = useCallback(() => setMovingFrom(null), [])

  const dropOn = (slot: SlotKey) => {
    if (movingFrom) moveRecipe(movingFrom, slot)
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
        moveRecipe,
        removeRecipe,
        movingFrom,
        startMove,
        cancelMove,
        dropOn,
        undoLabel,
        undo,
      }}
    >
      {children}
    </PlanContext>
  )
}

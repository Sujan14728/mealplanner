import type { DateKey, SlotKey, WeekSlot } from '@/lib/week'

export type PlanState = { [slot: SlotKey]: string | undefined }

export type PlanAction =
  | { type: 'place'; slot: SlotKey; recipeId: string }
  | { type: 'remove'; slot: SlotKey }
  | { type: 'move'; from: SlotKey; to: SlotKey }

export const planReducer = (state: PlanState, action: PlanAction): PlanState => {
  switch (action.type) {
    case 'place':
      if (state[action.slot] === action.recipeId) return state
      return { ...state, [action.slot]: action.recipeId }

    case 'remove': {
      const next = { ...state }
      delete next[action.slot]
      return next
    }

    case 'move': {
      const moving = state[action.from]
      if (!moving || action.from === action.to) return state

      const displaced = state[action.to]
      const next: PlanState = { ...state, [action.to]: moving }
      if (displaced) {
        next[action.from] = displaced
      } else {
        delete next[action.from]
      }
      return next
    }
  }
}

export const countPlanned = (plan: PlanState, slots: WeekSlot[]) =>
  slots.filter((slot) => plan[slot.key]).length

export const firstEmptySlot = (plan: PlanState, slots: WeekSlot[], startDay: DateKey) => {
  const start = Math.max(
    0,
    slots.findIndex((slot) => slot.day === startDay),
  )
  for (let i = 0; i < slots.length; i++) {
    const slot = slots[(start + i) % slots.length]
    if (!plan[slot.key]) return slot.key
  }
  return null
}

const MAX_HISTORY = 50

export type HistoryEntry = { plan: PlanState; label: string }

export type PlanHistory = { present: PlanState; past: HistoryEntry[] }

export type HistoryAction =
  | { type: 'apply'; action: PlanAction; label: string }
  | { type: 'undo' }
  | { type: 'purge'; recipeId: string }

export const INITIAL_HISTORY: PlanHistory = { present: {}, past: [] }

const withoutRecipe = (plan: PlanState, recipeId: string) =>
  Object.fromEntries(Object.entries(plan).filter(([, id]) => id !== recipeId)) as PlanState

export const historyReducer = (history: PlanHistory, action: HistoryAction): PlanHistory => {
  if (action.type === 'purge') {
    return {
      present: withoutRecipe(history.present, action.recipeId),
      past: history.past.map((entry) => ({
        ...entry,
        plan: withoutRecipe(entry.plan, action.recipeId),
      })),
    }
  }

  if (action.type === 'undo') {
    const last = history.past.at(-1)
    if (!last) return history
    return { present: last.plan, past: history.past.slice(0, -1) }
  }

  const next = planReducer(history.present, action.action)
  if (next === history.present) return history

  const entry = { plan: history.present, label: action.label }
  return { present: next, past: [...history.past, entry].slice(-MAX_HISTORY) }
}

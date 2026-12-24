import { MEAL_TYPES, type MealType } from '@/schemas/recipe'

export const DAYS = [
  { name: 'Mon', fullName: 'Monday', date: 21 },
  { name: 'Tue', fullName: 'Tuesday', date: 22 },
  { name: 'Wed', fullName: 'Wednesday', date: 23 },
  { name: 'Thu', fullName: 'Thursday', date: 24 },
  { name: 'Fri', fullName: 'Friday', date: 25 },
  { name: 'Sat', fullName: 'Saturday', date: 26 },
  { name: 'Sun', fullName: 'Sunday', date: 27 },
] as const

export type DayName = (typeof DAYS)[number]['name']
export type SlotKey = `${DayName}-${MealType}`

export const TODAY: DayName = 'Thu'
export const MEALS = MEAL_TYPES

export const slotKey = (day: DayName, meal: MealType): SlotKey => `${day}-${meal}`

export const ALL_SLOTS = DAYS.flatMap((day) =>
  MEALS.map((meal) => ({ key: slotKey(day.name, meal), day: day.name, meal })),
)

export const dayOf = (slot: SlotKey) => slot.split('-')[0] as DayName

export const describeSlot = (slot: SlotKey) => {
  const [dayName, meal] = slot.split('-')
  const day = DAYS.find((d) => d.name === dayName)
  const mealLabel = meal.charAt(0).toUpperCase() + meal.slice(1)
  return `${dayName} ${day?.date} · ${mealLabel}`
}

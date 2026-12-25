import { MEAL_TYPES, type MealType } from '@/schemas/recipe'

const DAY_NAMES = [
  { name: 'Mon', fullName: 'Monday' },
  { name: 'Tue', fullName: 'Tuesday' },
  { name: 'Wed', fullName: 'Wednesday' },
  { name: 'Thu', fullName: 'Thursday' },
  { name: 'Fri', fullName: 'Friday' },
  { name: 'Sat', fullName: 'Saturday' },
  { name: 'Sun', fullName: 'Sunday' },
] as const

export type DateKey = string
export type SlotKey = `${string}-${MealType}`

export type Day = {
  key: DateKey
  name: string
  fullName: string
  date: number
  month: number
  year: number
}

export type WeekSlot = { key: SlotKey; day: DateKey; meal: MealType }

export const MEALS = MEAL_TYPES
export const SLOT_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}-(breakfast|lunch|dinner)$/

const pad = (value: number) => String(value).padStart(2, '0')

export const toDateKey = (date: Date): DateKey =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`

const fromDateKey = (key: DateKey) => {
  const [year, month, day] = key.split('-').map(Number)
  return new Date(year, month - 1, day)
}

const weekdayIndex = (date: Date) => (date.getDay() + 6) % 7

export const addDays = (key: DateKey, days: number): DateKey => {
  const date = fromDateKey(key)
  date.setDate(date.getDate() + days)
  return toDateKey(date)
}

export const startOfWeek = (key: DateKey): DateKey => addDays(key, -weekdayIndex(fromDateKey(key)))

export const TODAY_KEY = toDateKey(new Date())
export const CURRENT_WEEK_START = startOfWeek(TODAY_KEY)

export const getWeek = (weekStart: DateKey): Day[] =>
  DAY_NAMES.map((day, index) => {
    const key = addDays(weekStart, index)
    const date = fromDateKey(key)
    return { ...day, key, date: date.getDate(), month: date.getMonth(), year: date.getFullYear() }
  })

export const slotKey = (day: DateKey, meal: MealType): SlotKey => `${day}-${meal}`

export const weekSlots = (days: Day[]): WeekSlot[] =>
  days.flatMap((day) => MEALS.map((meal) => ({ key: slotKey(day.key, meal), day: day.key, meal })))

export const dateOf = (slot: SlotKey): DateKey => slot.slice(0, 10)
export const mealOf = (slot: SlotKey) => slot.slice(11) as MealType

export const describeSlot = (slot: SlotKey) => {
  const date = fromDateKey(dateOf(slot))
  const meal = slot.slice(11)
  const mealLabel = meal.charAt(0).toUpperCase() + meal.slice(1)
  return `${DAY_NAMES[weekdayIndex(date)].name} ${date.getDate()} · ${mealLabel}`
}

const shortMonth = (month: number) =>
  new Date(2000, month, 1).toLocaleString('en', { month: 'short' })

export const describeWeek = (days: Day[]) => {
  const first = days[0]
  const last = days[6]
  const start =
    first.month === last.month ? `${first.date}` : `${first.date} ${shortMonth(first.month)}`
  return `${start} – ${last.date} ${shortMonth(last.month)} ${last.year}`
}

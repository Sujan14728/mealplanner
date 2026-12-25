import { formatQuantity } from '@/lib/format'
import type { PlanState } from '@/lib/planReducer'
import type { WeekSlot } from '@/lib/week'
import type { Recipe, Unit } from '@/schemas/recipe'

export type ShoppingItem = {
  id: string
  name: string
  label: string
  note?: string
}

export type ShoppingGroupData = {
  category: string
  items: ShoppingItem[]
}

type Part = { quantity: number; unit: Unit | null }

type Total = { base: number; unit: Unit | null; parts: Part[] }

type Entry = {
  name: string
  category: string
  totals: Map<string, Total>
  toTaste: boolean
  slots: Set<string>
}

const UNIT_FAMILIES: Record<Unit, { family: string; factor: number }> = {
  g: { family: 'mass', factor: 1 },
  kg: { family: 'mass', factor: 1000 },
  ml: { family: 'volume', factor: 1 },
  l: { family: 'volume', factor: 1000 },
  tsp: { family: 'spoon', factor: 1 },
  tbsp: { family: 'spoon', factor: 3 },
  piece: { family: 'piece', factor: 1 },
  slice: { family: 'slice', factor: 1 },
  clove: { family: 'clove', factor: 1 },
}

const round = (value: number) => Math.round(value * 100) / 100

const familyOf = (unit: Unit | null) => (unit ? UNIT_FAMILIES[unit].family : 'none')

const toDisplayPart = (family: string, base: number, unit: Unit | null): Part => {
  if (family === 'mass') {
    return base >= 1000
      ? { quantity: round(base / 1000), unit: 'kg' }
      : { quantity: round(base), unit: 'g' }
  }
  if (family === 'volume') {
    return base >= 1000
      ? { quantity: round(base / 1000), unit: 'l' }
      : { quantity: round(base), unit: 'ml' }
  }
  if (family === 'spoon') {
    return base >= 3 && base % 3 === 0
      ? { quantity: base / 3, unit: 'tbsp' }
      : { quantity: round(base), unit: 'tsp' }
  }
  return { quantity: round(base), unit }
}

const describeParts = (parts: Part[]) =>
  parts.map((part) => formatQuantity(part.quantity, part.unit)).join(' + ')

const buildLabel = (entry: Entry) => {
  const amounts = [...entry.totals.entries()].map(([family, total]) => {
    const part = toDisplayPart(family, total.base, total.unit)
    return formatQuantity(part.quantity, part.unit)
  })
  if (entry.toTaste) amounts.push('to taste')
  const label = amounts.join(' + ')
  return label.charAt(0).toUpperCase() + label.slice(1)
}

const buildNote = (entry: Entry) => {
  const notes: string[] = []
  if (entry.slots.size > 1) notes.push(`${entry.slots.size} meals`)

  for (const total of entry.totals.values()) {
    const units = new Set(total.parts.map((part) => part.unit))
    if (units.size > 1) notes.push(describeParts(total.parts))
  }
  return notes.length > 0 ? notes.join(' · ') : undefined
}

export const buildShoppingList = (
  plan: PlanState,
  slots: WeekSlot[],
  getRecipe: (id: string) => Recipe | undefined,
): ShoppingGroupData[] => {
  const entries = new Map<string, Entry>()

  for (const slot of slots) {
    const recipeId = plan[slot.key]
    const recipe = recipeId ? getRecipe(recipeId) : undefined
    if (!recipe) continue

    for (const ingredient of recipe.ingredients) {
      const id = ingredient.name.trim().toLowerCase()
      let entry = entries.get(id)
      if (!entry) {
        entry = {
          name: ingredient.name.trim(),
          category: ingredient.category,
          totals: new Map(),
          toTaste: false,
          slots: new Set(),
        }
        entries.set(id, entry)
      }
      entry.slots.add(slot.key)

      if (ingredient.quantity === null) {
        entry.toTaste = true
        continue
      }

      const family = familyOf(ingredient.unit)
      const factor = ingredient.unit ? UNIT_FAMILIES[ingredient.unit].factor : 1
      const total = entry.totals.get(family) ?? { base: 0, unit: ingredient.unit, parts: [] }
      total.base += ingredient.quantity * factor
      total.parts.push({ quantity: ingredient.quantity, unit: ingredient.unit })
      entry.totals.set(family, total)
    }
  }

  const groups = new Map<string, ShoppingItem[]>()
  for (const [id, entry] of entries) {
    const items = groups.get(entry.category) ?? []
    items.push({ id, name: entry.name, label: buildLabel(entry), note: buildNote(entry) })
    groups.set(entry.category, items)
  }

  return [...groups.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([category, items]) => ({
      category,
      items: items.sort((a, b) => a.name.localeCompare(b.name)),
    }))
}

export const shoppingListToText = (groups: ShoppingGroupData[], checked: Set<string>) =>
  groups
    .map((group) => ({
      category: group.category,
      items: group.items.filter((item) => !checked.has(item.id)),
    }))
    .filter((group) => group.items.length > 0)
    .map((group) =>
      [group.category, ...group.items.map((i) => `- ${i.name}: ${i.label}`)].join('\n'),
    )
    .join('\n\n')

import { z } from 'zod'

import type { PlanState } from '@/lib/planReducer'
import { ALL_SLOTS } from '@/lib/week'
import { recipeSchema } from '@/schemas/recipe'

const SLOT_KEYS = new Set<string>(ALL_SLOTS.map((slot) => slot.key))

export const storedPlanSchema = z
  .record(z.string(), z.string())
  .transform(
    (plan) =>
      Object.fromEntries(Object.entries(plan).filter(([slot]) => SLOT_KEYS.has(slot))) as PlanState,
  )

export const storedRecipesSchema = z.array(z.unknown()).transform((items) =>
  items.flatMap((item) => {
    const result = recipeSchema.safeParse(item)
    return result.success ? [result.data] : []
  }),
)

export const storedCheckedSchema = z.array(z.string())

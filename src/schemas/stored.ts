import { z } from 'zod'

import type { PlanState } from '@/lib/planReducer'
import { SLOT_KEY_PATTERN } from '@/lib/week'
import { recipeSchema } from '@/schemas/recipe'

export const storedPlanSchema = z
  .record(z.string(), z.string())
  .transform(
    (plan) =>
      Object.fromEntries(
        Object.entries(plan).filter(([slot]) => SLOT_KEY_PATTERN.test(slot)),
      ) as PlanState,
  )

export const storedRecipesSchema = z.array(z.unknown()).transform((items) =>
  items.flatMap((item) => {
    const result = recipeSchema.safeParse(item)
    return result.success ? [result.data] : []
  }),
)

export const storedCheckedSchema = z.array(z.string())

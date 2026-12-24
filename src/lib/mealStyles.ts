import { Coffee, Salad, Soup, type LucideIcon } from 'lucide-react'

import type { MealType } from '@/schemas/recipe'

type MealStyle = { icon: LucideIcon; surface: string; chip: string }

export const MEAL_STYLES: Record<MealType, MealStyle> = {
  breakfast: {
    icon: Coffee,
    surface:
      'bg-meal-breakfast hover:bg-meal-breakfast dark:bg-meal-breakfast dark:hover:bg-meal-breakfast',
    chip: 'bg-meal-breakfast text-meal-breakfast-foreground',
  },
  lunch: {
    icon: Salad,
    surface: 'bg-meal-lunch hover:bg-meal-lunch dark:bg-meal-lunch dark:hover:bg-meal-lunch',
    chip: 'bg-meal-lunch text-meal-lunch-foreground',
  },
  dinner: {
    icon: Soup,
    surface: 'bg-meal-dinner hover:bg-meal-dinner dark:bg-meal-dinner dark:hover:bg-meal-dinner',
    chip: 'bg-meal-dinner text-meal-dinner-foreground',
  },
}

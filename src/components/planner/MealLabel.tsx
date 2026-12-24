import { capitalize } from '@/lib/format'
import { MEAL_STYLES } from '@/lib/mealStyles'
import { cn } from '@/lib/utils'
import type { MealType } from '@/schemas/recipe'

export const MealLabel = ({ meal, className }: { meal: MealType; className?: string }) => {
  const { icon: Icon, chip } = MEAL_STYLES[meal]

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-semibold whitespace-nowrap',
        chip,
        className,
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
      {capitalize(meal)}
    </span>
  )
}

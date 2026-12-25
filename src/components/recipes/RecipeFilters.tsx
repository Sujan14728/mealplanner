import type { ReactNode } from 'react'

import { Toggle } from '@/components/ui/toggle'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { capitalize } from '@/lib/format'
import type { FilterValues, TimeLimit } from '@/lib/recipeQuery'
import { DIETS, MEAL_TYPES, type Diet, type MealType } from '@/schemas/recipe'

const FilterRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex items-start gap-3">
    <span className="text-muted-foreground w-12 shrink-0 pt-2 text-xs font-semibold uppercase">
      {label}
    </span>
    {children}
  </div>
)

type RecipeFiltersProps = {
  values: FilterValues
  onChange: (changes: Partial<FilterValues>) => void
}

export const RecipeFilters = ({ values, onChange }: RecipeFiltersProps) => {
  return (
    <div className="space-y-3">
      <FilterRow label="Meal">
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={1}
          className="flex-wrap"
          value={values.meal ?? ''}
          onValueChange={(value) => onChange({ meal: value === '' ? null : (value as MealType) })}
        >
          {MEAL_TYPES.map((meal) => (
            <ToggleGroupItem key={meal} value={meal}>
              {capitalize(meal)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </FilterRow>

      <FilterRow label="Diet">
        <ToggleGroup
          type="multiple"
          variant="outline"
          spacing={1}
          className="flex-wrap"
          value={values.diets}
          onValueChange={(value) => onChange({ diets: value as Diet[] })}
        >
          {DIETS.map((diet) => (
            <ToggleGroupItem key={diet} value={diet}>
              {capitalize(diet)}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </FilterRow>

      <FilterRow label="Time">
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={1}
          className="flex-wrap"
          value={values.time}
          onValueChange={(value) => onChange({ time: (value || 'any') as TimeLimit })}
        >
          <ToggleGroupItem value="any">Any</ToggleGroupItem>
          <ToggleGroupItem value="20">Under 20 min</ToggleGroupItem>
          <ToggleGroupItem value="40">Under 40 min</ToggleGroupItem>
        </ToggleGroup>
      </FilterRow>

      <FilterRow label="Show">
        <Toggle
          variant="outline"
          pressed={values.mine}
          onPressedChange={(mine) => onChange({ mine })}
        >
          My recipes
        </Toggle>
      </FilterRow>
    </div>
  )
}

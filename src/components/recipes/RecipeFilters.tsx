import type { ReactNode } from 'react'

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { capitalize } from '@/lib/format'
import type { RecipeQuery, SortKey, TimeLimit } from '@/lib/recipeQuery'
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
  query: RecipeQuery
  onChange: (changes: Partial<RecipeQuery>) => void
}

export const RecipeFilters = ({ query, onChange }: RecipeFiltersProps) => {
  return (
    <div className="space-y-3">
      <FilterRow label="Meal">
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={1}
          className="flex-wrap"
          value={query.meal ?? ''}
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
          value={query.diets}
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
          value={query.time}
          onValueChange={(value) => onChange({ time: (value || 'any') as TimeLimit })}
        >
          <ToggleGroupItem value="any">Any</ToggleGroupItem>
          <ToggleGroupItem value="20">Under 20 min</ToggleGroupItem>
          <ToggleGroupItem value="40">Under 40 min</ToggleGroupItem>
        </ToggleGroup>
      </FilterRow>

      <FilterRow label="Sort">
        <Select value={query.sort} onValueChange={(value) => onChange({ sort: value as SortKey })}>
          <SelectTrigger className="h-10 w-48" aria-label="Sort recipes">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="name">Name (A to Z)</SelectItem>
            <SelectItem value="time">Quickest first</SelectItem>
            <SelectItem value="difficulty">Easiest first</SelectItem>
          </SelectContent>
        </Select>
      </FilterRow>
    </div>
  )
}

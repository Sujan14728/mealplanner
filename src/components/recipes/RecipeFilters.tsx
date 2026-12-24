import type { ReactNode } from 'react'

import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'

const FilterRow = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="flex items-start gap-3">
    <span className="text-muted-foreground w-12 shrink-0 pt-2 text-xs font-semibold uppercase">
      {label}
    </span>
    {children}
  </div>
)

export const RecipeFilters = () => {
  return (
    <div className="space-y-3">
      <FilterRow label="Meal">
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={1}
          defaultValue="dinner"
          className="flex-wrap"
        >
          <ToggleGroupItem value="breakfast">Breakfast</ToggleGroupItem>
          <ToggleGroupItem value="lunch">Lunch</ToggleGroupItem>
          <ToggleGroupItem value="dinner">Dinner</ToggleGroupItem>
        </ToggleGroup>
      </FilterRow>

      <FilterRow label="Diet">
        <ToggleGroup
          type="multiple"
          variant="outline"
          spacing={1}
          defaultValue={['vegetarian']}
          className="flex-wrap"
        >
          <ToggleGroupItem value="vegetarian">Vegetarian</ToggleGroupItem>
          <ToggleGroupItem value="vegan">Vegan</ToggleGroupItem>
          <ToggleGroupItem value="dairy-free">Dairy-free</ToggleGroupItem>
          <ToggleGroupItem value="gluten-free">Gluten-free</ToggleGroupItem>
        </ToggleGroup>
      </FilterRow>

      <FilterRow label="Time">
        <ToggleGroup
          type="single"
          variant="outline"
          spacing={1}
          defaultValue="any"
          className="flex-wrap"
        >
          <ToggleGroupItem value="any">Any</ToggleGroupItem>
          <ToggleGroupItem value="20">Under 20 min</ToggleGroupItem>
          <ToggleGroupItem value="40">Under 40 min</ToggleGroupItem>
        </ToggleGroup>
      </FilterRow>
    </div>
  )
}

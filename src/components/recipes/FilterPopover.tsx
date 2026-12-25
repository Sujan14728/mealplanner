import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'

import { RecipeFilters } from '@/components/recipes/RecipeFilters'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import {
  countActiveFilters,
  DEFAULT_QUERY,
  pickFilters,
  type FilterValues,
  type RecipeQuery,
} from '@/lib/recipeQuery'

type FilterPopoverProps = {
  query: RecipeQuery
  disabled?: boolean
  onApply: (values: FilterValues) => void
}

export const FilterPopover = ({ query, disabled, onApply }: FilterPopoverProps) => {
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<FilterValues>(pickFilters(query))

  const activeCount = countActiveFilters(pickFilters(query))

  const handleOpenChange = (next: boolean) => {
    if (next) setDraft(pickFilters(query))
    setOpen(next)
  }

  const apply = () => {
    onApply(draft)
    setOpen(false)
  }

  return (
    <Popover open={open} onOpenChange={handleOpenChange}>
      <PopoverTrigger asChild>
        <Button
          variant={activeCount > 0 ? 'secondary' : 'outline'}
          className="relative size-10 p-0"
          aria-label={activeCount > 0 ? `Filters, ${activeCount} active` : 'Filters'}
          disabled={disabled}
        >
          <SlidersHorizontal />
          {activeCount > 0 && (
            <Badge
              className="ring-background absolute -top-1.5 -right-1.5 h-5 min-w-5 justify-center px-1 tabular-nums ring-2"
              aria-hidden="true"
            >
              {activeCount}
            </Badge>
          )}
        </Button>
      </PopoverTrigger>

      <PopoverContent
        align="end"
        aria-label="Recipe filters"
        className="w-[min(24rem,calc(100vw-2rem))] space-y-4 p-4"
      >
        <h3 className="text-base font-semibold">Filters</h3>

        <RecipeFilters values={draft} onChange={(changes) => setDraft({ ...draft, ...changes })} />

        <div className="flex justify-between gap-2">
          <Button
            variant="ghost"
            className="h-10"
            onClick={() => setDraft(pickFilters(DEFAULT_QUERY))}
          >
            Reset
          </Button>
          <Button className="h-10 px-5" onClick={apply}>
            Apply
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  )
}

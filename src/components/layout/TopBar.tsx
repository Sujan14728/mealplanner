import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  Plus,
  UtensilsCrossed,
} from 'lucide-react'

import { ExportButton } from '@/components/export/ExportButton'
import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { UndoButton } from '@/components/layout/UndoButton'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useShopping } from '@/hooks/useShopping'
import { useWorkspace } from '@/hooks/useWorkspace'
import { usePlan } from '@/hooks/usePlan'

export const TopBar = () => {
  const { remainingCount } = useShopping()
  const { weekLabel, isCurrentWeek, showPreviousWeek, showNextWeek, showThisWeek } = usePlan()
  const {
    panel: activePanel,
    togglePanel: onTogglePanel,
    openNewRecipe: onNewRecipe,
  } = useWorkspace()

  return (
    <header className="bg-background flex h-16 shrink-0 items-center justify-between gap-2 border-b px-3 sm:gap-4 sm:px-4 lg:px-6">
      <div className="flex items-center gap-2">
        <span className="bg-primary text-primary-foreground hidden size-8 items-center justify-center rounded-lg min-[380px]:flex">
          <UtensilsCrossed className="size-4" aria-hidden="true" />
        </span>
        <h1 className="sr-only text-2xl font-bold tracking-tight sm:not-sr-only lg:max-xl:sr-only">
          Mise
        </h1>
      </div>

      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="icon"
          className="size-10"
          aria-label="Previous week"
          onClick={showPreviousWeek}
        >
          <ChevronLeft />
        </Button>
        <span className="min-w-24 text-center text-xs font-medium whitespace-nowrap tabular-nums sm:w-36 sm:text-sm">
          {weekLabel}
        </span>
        <Button
          variant="outline"
          size="icon"
          className="size-10"
          aria-label="Next week"
          onClick={showNextWeek}
        >
          <ChevronRight />
        </Button>
        <Button
          variant="outline"
          className="hidden h-10 px-3 sm:inline-flex"
          disabled={isCurrentWeek}
          onClick={showThisWeek}
        >
          This week
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <UndoButton />
        <ExportButton className="hidden sm:inline-flex" />
        <ThemeToggle />
        <div className="hidden items-center gap-2 lg:flex">
          <Button
            variant={activePanel === 'recipes' ? 'secondary' : 'outline'}
            aria-pressed={activePanel === 'recipes'}
            className="h-10 px-3"
            onClick={() => onTogglePanel('recipes')}
          >
            <BookOpen />
            Recipes
          </Button>
          <Button
            variant={activePanel === 'shopping' ? 'secondary' : 'outline'}
            aria-pressed={activePanel === 'shopping'}
            className="h-10 px-3"
            onClick={() => onTogglePanel('shopping')}
          >
            <ListChecks />
            Shopping list
            <Badge
              variant={remainingCount === 0 ? 'secondary' : 'default'}
              className="min-w-8 justify-center tabular-nums"
            >
              {remainingCount}
              <span className="sr-only"> items left</span>
            </Badge>
          </Button>
          <Button className="h-10 px-3" onClick={onNewRecipe}>
            <Plus />
            New recipe
          </Button>
        </div>
      </div>
    </header>
  )
}

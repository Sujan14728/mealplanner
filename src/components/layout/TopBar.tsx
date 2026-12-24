import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  Plus,
  UtensilsCrossed,
} from 'lucide-react'

import { ThemeToggle } from '@/components/layout/ThemeToggle'
import { UndoButton } from '@/components/layout/UndoButton'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useShopping } from '@/hooks/useShopping'
import { useWorkspace } from '@/hooks/useWorkspace'

export const TopBar = () => {
  const { remainingCount } = useShopping()
  const {
    panel: activePanel,
    togglePanel: onTogglePanel,
    openNewRecipe: onNewRecipe,
  } = useWorkspace()

  return (
    <header className="bg-background flex h-16 shrink-0 items-center justify-between gap-2 border-b px-3 sm:gap-4 sm:px-4 lg:px-6">
      <div className="flex items-center gap-2">
        <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
          <UtensilsCrossed className="size-4" aria-hidden="true" />
        </span>
        <h1 className="sr-only text-2xl font-bold tracking-tight sm:not-sr-only">Mise</h1>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" className="size-10" aria-label="Previous week">
          <ChevronLeft />
        </Button>
        <span className="min-w-24 text-center text-xs font-medium whitespace-nowrap tabular-nums sm:min-w-32 sm:text-sm">
          21 – 27 Dec 2026
        </span>
        <Button variant="outline" size="icon" className="size-10" aria-label="Next week">
          <ChevronRight />
        </Button>
        <Button variant="outline" className="hidden h-10 px-3 sm:inline-flex">
          This week
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <UndoButton />
        <ThemeToggle />
        <div className="hidden items-center gap-2 lg:flex">
          <Button
            variant={activePanel === 'recipes' ? 'secondary' : 'outline'}
            aria-pressed={activePanel === 'recipes'}
            aria-label="Recipes"
            className="h-10 px-3"
            onClick={() => onTogglePanel('recipes')}
          >
            <BookOpen />
            Recipes
          </Button>
          <Button
            variant={activePanel === 'shopping' ? 'secondary' : 'outline'}
            aria-pressed={activePanel === 'shopping'}
            aria-label={
              remainingCount > 0 ? `Shopping list, ${remainingCount} items left` : 'Shopping list'
            }
            className="h-10 px-3"
            onClick={() => onTogglePanel('shopping')}
          >
            <ListChecks />
            Shopping list
            {remainingCount > 0 && <Badge className="tabular-nums">{remainingCount}</Badge>}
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

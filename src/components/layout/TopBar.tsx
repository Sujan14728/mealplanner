import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  ListChecks,
  Plus,
  UtensilsCrossed,
} from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { PanelId } from '@/types/workspace'

type TopBarProps = {
  activePanel: PanelId | null
  onTogglePanel: (panel: PanelId) => void
}

export const TopBar = ({ activePanel, onTogglePanel }: TopBarProps) => {
  return (
    <header className="bg-background flex h-16 shrink-0 items-center justify-between gap-4 border-b px-4 lg:px-6">
      <div className="flex items-center gap-2">
        <span className="bg-primary text-primary-foreground flex size-8 items-center justify-center rounded-lg">
          <UtensilsCrossed className="size-4" aria-hidden="true" />
        </span>
        <h1 className="text-xl font-semibold tracking-tight">Mise</h1>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="outline" size="icon" className="size-10" aria-label="Previous week">
          <ChevronLeft />
        </Button>
        <span className="min-w-36 text-center text-sm font-medium tabular-nums">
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
        <Button
          variant={activePanel === 'recipes' ? 'secondary' : 'outline'}
          aria-pressed={activePanel === 'recipes'}
          aria-label="Recipes"
          className="h-10 px-3"
          onClick={() => onTogglePanel('recipes')}
        >
          <BookOpen />
          <span className="hidden lg:inline">Recipes</span>
        </Button>
        <Button
          variant={activePanel === 'shopping' ? 'secondary' : 'outline'}
          aria-pressed={activePanel === 'shopping'}
          aria-label="Shopping list"
          className="h-10 px-3"
          onClick={() => onTogglePanel('shopping')}
        >
          <ListChecks />
          <span className="hidden lg:inline">Shopping list</span>
          <Badge className="tabular-nums">57</Badge>
        </Button>
        <Button className="h-10 px-3">
          <Plus />
          <span className="hidden lg:inline">New recipe</span>
        </Button>
      </div>
    </header>
  )
}

import { BookOpen, CalendarDays, ListChecks, type LucideIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { useShopping } from '@/hooks/useShopping'
import { useWorkspace } from '@/hooks/useWorkspace'
import type { PanelId } from '@/types/workspace'

const ITEMS: { id: PanelId | null; label: string; icon: LucideIcon }[] = [
  { id: null, label: 'Plan', icon: CalendarDays },
  { id: 'recipes', label: 'Recipes', icon: BookOpen },
  { id: 'shopping', label: 'List', icon: ListChecks },
]

export const BottomNav = () => {
  const { remainingCount } = useShopping()
  const { panel: activePanel, setPanel: onSelect } = useWorkspace()

  return (
    <nav
      aria-label="Workspace"
      className="bg-background grid shrink-0 grid-cols-3 gap-2 border-t p-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))]"
    >
      {ITEMS.map(({ id, label, icon: Icon }) => {
        const active = activePanel === id
        return (
          <Button
            key={label}
            variant={active ? 'secondary' : 'ghost'}
            aria-pressed={active}
            className="relative h-14 flex-col gap-0.5 text-xs"
            onClick={() => onSelect(id)}
          >
            <Icon className="size-5" />
            {label}
            {id === 'shopping' && remainingCount > 0 && (
              <Badge className="absolute top-1 left-1/2 ml-2 tabular-nums">
                {remainingCount}
                <span className="sr-only"> items left</span>
              </Badge>
            )}
          </Button>
        )
      })}
    </nav>
  )
}

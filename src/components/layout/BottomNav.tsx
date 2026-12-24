import { BookOpen, CalendarDays, ListChecks, type LucideIcon } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import type { PanelId } from '@/types/workspace'

type BottomNavProps = {
  activePanel: PanelId | null
  onSelect: (panel: PanelId | null) => void
}

const ITEMS: { id: PanelId | null; label: string; icon: LucideIcon }[] = [
  { id: null, label: 'Plan', icon: CalendarDays },
  { id: 'recipes', label: 'Recipes', icon: BookOpen },
  { id: 'shopping', label: 'List', icon: ListChecks },
]

export const BottomNav = ({ activePanel, onSelect }: BottomNavProps) => {
  return (
    <nav
      aria-label="Workspace"
      className="bg-background grid shrink-0 grid-cols-3 gap-2 border-t p-2"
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
            {id === 'shopping' && (
              <Badge className="absolute top-1 left-1/2 ml-2 tabular-nums">57</Badge>
            )}
          </Button>
        )
      })}
    </nav>
  )
}

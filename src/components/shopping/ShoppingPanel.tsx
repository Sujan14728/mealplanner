import { useState } from 'react'
import { Copy, Eye, EyeOff } from 'lucide-react'

import { ShoppingGroup } from '@/components/shopping/ShoppingGroup'
import { Button } from '@/components/ui/button'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FAKE_SHOPPING } from '@/data/fakeShopping'
import { usePlan } from '@/hooks/usePlan'

const ALL_ITEMS = FAKE_SHOPPING.flatMap((group) => group.items)

export const ShoppingPanel = () => {
  const { plannedCount } = usePlan()
  const [checked, setChecked] = useState(
    () => new Set(ALL_ITEMS.filter((item) => item.checked).map((item) => item.id)),
  )
  const [hideChecked, setHideChecked] = useState(false)

  const toggle = (id: string) => {
    setChecked((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const percent = Math.round((checked.size / ALL_ITEMS.length) * 100)

  const visibleGroups = FAKE_SHOPPING.map((group) => ({
    ...group,
    items: hideChecked ? group.items.filter((item) => !checked.has(item.id)) : group.items,
  })).filter((group) => group.items.length > 0)

  return (
    <>
      <div className="space-y-3 border-b p-4">
        <div>
          <h3 className="text-xl font-semibold">{ALL_ITEMS.length} items</h3>
          <p className="text-muted-foreground text-sm">
            From {plannedCount} planned meals, 21 – 27 Dec. Same ingredients are combined.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-sm font-medium">
            <span>
              {checked.size} of {ALL_ITEMS.length} checked
            </span>
            <span className="text-muted-foreground tabular-nums">{percent}%</span>
          </div>
          <Progress value={percent} aria-label="Shopping progress" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="h-10">
            <Copy />
            Copy list
          </Button>
          <Button
            variant={hideChecked ? 'secondary' : 'outline'}
            aria-pressed={hideChecked}
            className="h-10"
            onClick={() => setHideChecked((current) => !current)}
          >
            {hideChecked ? <Eye /> : <EyeOff />}
            Hide checked
          </Button>
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-5 p-4">
          {visibleGroups.map((group) => (
            <ShoppingGroup key={group.category} group={group} checked={checked} onToggle={toggle} />
          ))}
        </div>
      </ScrollArea>
    </>
  )
}

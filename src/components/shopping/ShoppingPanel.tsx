import { useState } from 'react'
import { Copy, Eye, EyeOff, ListChecks, PartyPopper } from 'lucide-react'

import { ShoppingGroup } from '@/components/shopping/ShoppingGroup'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Progress } from '@/components/ui/progress'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Skeleton } from '@/components/ui/skeleton'
import { usePlan } from '@/hooks/usePlan'
import { useRecipesContext } from '@/hooks/useRecipesContext'
import { useShopping } from '@/hooks/useShopping'
import { useWorkspace } from '@/hooks/useWorkspace'

export const ShoppingPanel = () => {
  const { plannedCount, weekLabel } = usePlan()
  const { setPanel } = useWorkspace()
  const { groups, itemCount, checkedCount, checked, toggleItem, copyList } = useShopping()
  const [hideChecked, setHideChecked] = useState(false)
  const { status } = useRecipesContext()

  if (status === 'loading' && plannedCount > 0) {
    return (
      <div className="space-y-4 p-4" aria-busy="true">
        <p className="sr-only" role="status">
          Loading your shopping list
        </p>
        <Skeleton className="h-6 w-24" />
        <Skeleton className="h-4 w-48" />
        <div className="space-y-3 pt-2">
          {Array.from({ length: 6 }, (_, index) => (
            <Skeleton key={index} className="h-10 w-full" />
          ))}
        </div>
      </div>
    )
  }

  if (itemCount === 0) {
    return (
      <div className="p-4">
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <ListChecks />
            </EmptyMedia>
            <EmptyTitle>Your shopping list is empty</EmptyTitle>
            <EmptyDescription>
              Plan some meals and their ingredients will appear here, combined.
            </EmptyDescription>
          </EmptyHeader>
          <Button variant="outline" onClick={() => setPanel('recipes')}>
            Browse recipes
          </Button>
        </Empty>
      </div>
    )
  }

  const percent = Math.round((checkedCount / itemCount) * 100)

  const visibleGroups = groups
    .map((group) => ({
      ...group,
      items: hideChecked ? group.items.filter((item) => !checked.has(item.id)) : group.items,
    }))
    .filter((group) => group.items.length > 0)

  return (
    <>
      <div className="space-y-3 border-b p-4">
        <div>
          <h3 className="text-xl font-semibold">
            {itemCount} {itemCount === 1 ? 'item' : 'items'}
          </h3>
          <p className="text-muted-foreground text-sm">
            {weekLabel} · From {plannedCount} planned {plannedCount === 1 ? 'meal' : 'meals'}. Same
            ingredients are combined.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-sm font-medium">
            <span>
              {checkedCount} of {itemCount} checked
            </span>
            <span className="text-muted-foreground tabular-nums">{percent}%</span>
          </div>
          <Progress value={percent} aria-label="Shopping progress" />
        </div>

        <div className="grid grid-cols-2 gap-2">
          <Button variant="outline" className="h-10" onClick={copyList}>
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
          {visibleGroups.length === 0 && (
            <Empty className="border">
              <EmptyHeader>
                <EmptyMedia variant="icon">
                  <PartyPopper />
                </EmptyMedia>
                <EmptyTitle>All checked off</EmptyTitle>
                <EmptyDescription>Everything on the list is in the basket.</EmptyDescription>
              </EmptyHeader>
            </Empty>
          )}
          {visibleGroups.map((group) => (
            <ShoppingGroup
              key={group.category}
              group={group}
              checked={checked}
              onToggle={toggleItem}
            />
          ))}
        </div>
      </ScrollArea>
    </>
  )
}

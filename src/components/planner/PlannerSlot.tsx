import { useDraggable, useDroppable } from '@dnd-kit/core'
import { ArrowDownToLine, Ellipsis, Info, MoveRight, Plus, Replace, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Skeleton } from '@/components/ui/skeleton'
import { usePlan } from '@/hooks/usePlan'
import { useRecipeLookup } from '@/hooks/useRecipeLookup'
import { useRecipesContext } from '@/hooks/useRecipesContext'
import { useWorkspace } from '@/hooks/useWorkspace'
import { dragSlotId, dropSlotId, type DragData, type DropData } from '@/lib/dnd'
import { formatMinutes, formatServings } from '@/lib/format'
import { MEAL_STYLES } from '@/lib/mealStyles'
import { cn } from '@/lib/utils'
import { describeSlot, mealOf, type SlotKey } from '@/lib/week'

const emptyClasses =
  'text-muted-foreground hover:border-ring h-auto min-h-24 w-full flex-col rounded-xl border-2 border-dashed bg-transparent'

const filledClasses =
  'text-card-foreground dark:border-border h-auto min-h-24 w-full flex-col items-stretch justify-between gap-2 rounded-xl p-2.5 text-left whitespace-normal shadow-xs hover:shadow-md'

const overClasses = 'border-primary bg-primary/10 ring-primary/30 ring-2'

export const PlannerSlot = ({ slot }: { slot: SlotKey }) => {
  const {
    plan,
    targetSlot,
    movingFrom,
    chooseTarget,
    removeRecipe,
    startMove,
    cancelMove,
    dropOn,
  } = usePlan()
  const { panel, setPanel, selectRecipe, openRecipeDetails } = useWorkspace()
  const lookup = useRecipeLookup()
  const { status } = useRecipesContext()

  const recipeId = plan[slot]
  const recipe = recipeId ? lookup(recipeId) : undefined
  const label = describeSlot(slot)
  const surface = MEAL_STYLES[mealOf(slot)].surface
  const title = recipe?.title ?? 'Recipe unavailable'
  const isMoving = movingFrom !== null
  const isTarget = panel === 'recipes' && slot === targetSlot && !isMoving

  const { setNodeRef: setDropRef, isOver } = useDroppable({
    id: dropSlotId(slot),
    data: { type: 'slot', slot, label } satisfies DropData,
  })

  const {
    setNodeRef: setDragRef,
    attributes,
    listeners,
    isDragging,
  } = useDraggable({
    id: dragSlotId(slot),
    disabled: !recipeId || isMoving,
    data: { type: 'slot', slot, title } satisfies DragData,
  })

  const openRecipes = () => {
    chooseTarget(slot)
    selectRecipe(null)
    setPanel('recipes')
  }

  if (!recipeId) {
    return (
      <Button
        ref={setDropRef}
        variant="outline"
        aria-label={isMoving ? `Move here: ${label}` : `Add recipe to ${label}`}
        className={cn(
          emptyClasses,
          isTarget && 'border-primary ring-primary/30 ring-2',
          isMoving && 'border-primary text-primary',
          isOver && overClasses,
        )}
        onClick={isMoving ? () => dropOn(slot) : openRecipes}
      >
        {isMoving ? <ArrowDownToLine aria-hidden="true" /> : <Plus aria-hidden="true" />}
        {isMoving ? 'Move here' : 'Add'}
      </Button>
    )
  }

  if (status === 'loading') {
    return (
      <div
        aria-hidden="true"
        className={cn(
          filledClasses,
          surface,
          'flex min-h-24 flex-col justify-between border px-2.5 py-2.5 shadow-none',
        )}
      >
        <div className="space-y-1.5">
          <Skeleton className="bg-foreground/10 h-3.5 w-3/4" />
          <Skeleton className="bg-foreground/10 h-3.5 w-1/2" />
        </div>
        <Skeleton className="bg-foreground/10 h-3 w-2/3" />
      </div>
    )
  }

  const meta = recipe
    ? `${formatMinutes(recipe.cookingTimeMinutes)} · ${formatServings(recipe.servings)}`
    : 'Remove it or pick another'

  const content = (
    <>
      <span className="line-clamp-3 pr-6 text-sm leading-snug font-semibold">{title}</span>
      <span className="text-muted-foreground text-xs font-normal tabular-nums">{meta}</span>
    </>
  )

  if (isMoving) {
    const isSource = slot === movingFrom
    return (
      <Button
        ref={setDropRef}
        variant="outline"
        className={cn(
          filledClasses,
          surface,
          'border-primary',
          isSource && 'ring-primary/30 ring-2',
        )}
        onClick={isSource ? cancelMove : () => dropOn(slot)}
      >
        {content}
        <span className="text-primary text-xs font-semibold">
          {isSource ? 'Moving…' : 'Swap here'}
        </span>
        <span className="sr-only">
          {isSource ? 'Press to cancel moving' : `Press to swap with the meal at ${label}`}
        </span>
      </Button>
    )
  }

  return (
    <div ref={setDropRef} className="relative">
      <Button
        ref={setDragRef}
        {...attributes}
        {...listeners}
        variant="outline"
        className={cn(
          filledClasses,
          surface,
          isTarget && 'border-primary ring-primary/30 ring-2',
          isOver && !isDragging && overClasses,
          isDragging && 'opacity-40',
        )}
        onClick={() => openRecipeDetails(recipeId)}
      >
        {content}
        <span className="sr-only">, {label}</span>
      </Button>

      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="ghost"
            size="icon"
            className="absolute top-1 right-1 size-8"
            aria-label={`Actions for ${title} at ${label}`}
          >
            <Ellipsis />
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-48">
          <DropdownMenuItem onSelect={() => openRecipeDetails(recipeId)}>
            <Info />
            View details
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={openRecipes}>
            <Replace />
            Replace recipe
          </DropdownMenuItem>
          <DropdownMenuItem onSelect={() => startMove(slot)}>
            <MoveRight />
            Move to another slot
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem variant="destructive" onSelect={() => removeRecipe(slot)}>
            <Trash2 />
            Remove
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

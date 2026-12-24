import { ArrowDownToLine, MoveRight, Plus, Replace, Trash2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { usePlan } from '@/hooks/usePlan'
import { useRecipeLookup } from '@/hooks/useRecipeLookup'
import { useWorkspace } from '@/hooks/useWorkspace'
import { formatMinutes } from '@/lib/format'
import { cn } from '@/lib/utils'
import { describeSlot, type SlotKey } from '@/lib/week'

const emptyClasses =
  'text-muted-foreground hover:border-ring h-auto min-h-24 w-full flex-col rounded-xl border-2 border-dashed bg-transparent'

const filledClasses =
  'bg-card text-card-foreground h-auto min-h-24 w-full flex-col items-stretch justify-between gap-2 rounded-xl p-2.5 text-left whitespace-normal shadow-xs hover:shadow-md'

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
  const { panel, setPanel } = useWorkspace()
  const lookup = useRecipeLookup()

  const recipeId = plan[slot]
  const recipe = recipeId ? lookup(recipeId) : undefined
  const label = describeSlot(slot)
  const isMoving = movingFrom !== null
  const isTarget = panel === 'recipes' && slot === targetSlot && !isMoving

  const openRecipes = () => {
    chooseTarget(slot)
    setPanel('recipes')
  }

  if (!recipeId) {
    return (
      <Button
        variant="outline"
        aria-label={isMoving ? `Move here: ${label}` : `Add recipe to ${label}`}
        className={cn(
          emptyClasses,
          isTarget && 'border-primary ring-primary/30 ring-2',
          isMoving && 'border-primary text-primary',
        )}
        onClick={isMoving ? () => dropOn(slot) : openRecipes}
      >
        {isMoving ? <ArrowDownToLine aria-hidden="true" /> : <Plus aria-hidden="true" />}
        {isMoving ? 'Move here' : 'Add'}
      </Button>
    )
  }

  const title = recipe?.title ?? 'Recipe unavailable'
  const meta = recipe
    ? `${formatMinutes(recipe.cookingTimeMinutes)} · ${recipe.servings} servings`
    : 'Remove it or pick another'

  const content = (
    <>
      <span className="line-clamp-3 text-sm leading-snug font-semibold">{title}</span>
      <span className="text-muted-foreground text-xs font-normal tabular-nums">{meta}</span>
    </>
  )

  if (isMoving) {
    const isSource = slot === movingFrom
    return (
      <Button
        variant="outline"
        aria-label={isSource ? `Cancel moving ${title}` : `Swap with ${title} at ${label}`}
        className={cn(filledClasses, 'border-primary', isSource && 'ring-primary/30 ring-2')}
        onClick={isSource ? cancelMove : () => dropOn(slot)}
      >
        {content}
        <span className="text-primary text-xs font-semibold">
          {isSource ? 'Moving…' : 'Swap here'}
        </span>
      </Button>
    )
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          aria-label={`${label}: ${title}. Open actions`}
          className={cn(filledClasses, isTarget && 'border-primary ring-primary/30 ring-2')}
        >
          {content}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="w-48">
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
  )
}

import { useDraggable } from '@dnd-kit/core'
import { Clock } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { useWorkspace } from '@/hooks/useWorkspace'
import { isCustomRecipe } from '@/lib/customRecipe'
import { dragRecipeId, type DragData } from '@/lib/dnd'
import { cn } from '@/lib/utils'
import { useAddToPlan } from '@/hooks/useAddToPlan'
import { usePlan } from '@/hooks/usePlan'
import { capitalize, formatMinutes, formatServings } from '@/lib/format'
import { describeSlot } from '@/lib/week'
import type { Recipe } from '@/schemas/recipe'

type RecipeCardProps = {
  recipe: Recipe
  onSelect: () => void
}

export const RecipeCard = ({ recipe, onSelect }: RecipeCardProps) => {
  const addToPlan = useAddToPlan()
  const { targetSlot } = usePlan()
  const { isDesktop } = useWorkspace()

  const { setNodeRef, listeners, isDragging } = useDraggable({
    id: dragRecipeId(recipe.id),
    disabled: !isDesktop,
    data: { type: 'recipe', recipeId: recipe.id, title: recipe.title } satisfies DragData,
  })

  return (
    <Card ref={setNodeRef} {...listeners} className={cn(isDragging && 'opacity-40')}>
      <CardHeader>
        <CardTitle role="heading" aria-level={3}>
          <Button
            variant="link"
            className="text-foreground h-auto p-0 text-left text-base font-semibold whitespace-normal"
            onClick={onSelect}
          >
            {recipe.title}
          </Button>
        </CardTitle>
        {recipe.description && (
          <CardDescription className="line-clamp-2">{recipe.description}</CardDescription>
        )}
        <CardAction>
          <Button
            className="h-10 px-4"
            aria-label={`Add ${recipe.title} to ${targetSlot ? describeSlot(targetSlot) : 'the plan'}`}
            onClick={() => addToPlan(recipe.id)}
          >
            Add
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-sm tabular-nums">
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden="true" />
            {formatMinutes(recipe.cookingTimeMinutes)}
          </span>
          <span>{capitalize(recipe.difficulty)}</span>
          <span>{formatServings(recipe.servings)}</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {isCustomRecipe(recipe) && <Badge>Yours</Badge>}
          {recipe.diet.map((tag) => (
            <Badge key={tag} variant="secondary">
              {capitalize(tag)}
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

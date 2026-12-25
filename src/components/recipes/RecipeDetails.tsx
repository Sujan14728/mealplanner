import { useState } from 'react'
import { ChevronLeft, Pencil, Trash2 } from 'lucide-react'
import { toast } from 'sonner'

import { DeleteRecipeDialog } from '@/components/recipes/DeleteRecipeDialog'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Separator } from '@/components/ui/separator'
import { usePlan } from '@/hooks/usePlan'
import { useRecipesContext } from '@/hooks/useRecipesContext'
import { useWorkspace } from '@/hooks/useWorkspace'
import { isCustomRecipe } from '@/lib/customRecipe'
import { capitalize, formatMinutes, formatQuantity } from '@/lib/format'
import { MEAL_STYLES } from '@/lib/mealStyles'
import { cn } from '@/lib/utils'
import { describeSlot, mealOf } from '@/lib/week'
import type { Recipe } from '@/schemas/recipe'

type RecipeDetailsProps = {
  recipe: Recipe
  onBack: () => void
}

export const RecipeDetails = ({ recipe, onBack }: RecipeDetailsProps) => {
  const { plan, slots, weekLabel, purgeRecipe } = usePlan()
  const { deleteRecipe } = useRecipesContext()
  const { openEditRecipe, selectRecipe } = useWorkspace()
  const [confirmingDelete, setConfirmingDelete] = useState(false)
  const plannedSlots = slots.filter((slot) => plan[slot.key] === recipe.id)
  const isCustom = isCustomRecipe(recipe)
  const plannedTotal = Object.values(plan).filter((id) => id === recipe.id).length

  const confirmDelete = () => {
    purgeRecipe(recipe.id)
    deleteRecipe(recipe.id)
    selectRecipe(null)
    toast.success(`Deleted “${recipe.title}”`)
    requestAnimationFrame(() => document.getElementById('recipe-search')?.focus())
  }

  return (
    <>
      <div className="flex items-center justify-between gap-2 border-b p-2">
        <Button variant="ghost" className="h-10 px-2" onClick={onBack}>
          <ChevronLeft />
          All recipes
        </Button>
        {isCustom && (
          <div className="flex gap-1">
            <Button variant="ghost" className="h-10 px-3" onClick={() => openEditRecipe(recipe.id)}>
              <Pencil />
              Edit
            </Button>
            <Button
              variant="ghost"
              className="text-destructive hover:text-destructive h-10 px-3"
              onClick={() => setConfirmingDelete(true)}
            >
              <Trash2 />
              Delete
            </Button>
          </div>
        )}
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-5 p-4">
          <div className="space-y-2">
            <h3 className="text-2xl leading-tight font-semibold tracking-tight">{recipe.title}</h3>
            {recipe.description && <p className="text-muted-foreground">{recipe.description}</p>}
            <div className="flex flex-wrap gap-1.5">
              {isCustom && <Badge>Yours</Badge>}
              {recipe.diet.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {capitalize(tag)}
                </Badge>
              ))}
            </div>
          </div>

          <dl className="grid grid-cols-3 gap-2">
            <div className="bg-muted rounded-lg p-3">
              <dt className="text-muted-foreground text-xs font-medium">Cooking time</dt>
              <dd className="font-semibold tabular-nums">
                {formatMinutes(recipe.cookingTimeMinutes)}
              </dd>
            </div>
            <div className="bg-muted rounded-lg p-3">
              <dt className="text-muted-foreground text-xs font-medium">Difficulty</dt>
              <dd className="font-semibold">{capitalize(recipe.difficulty)}</dd>
            </div>
            <div className="bg-muted rounded-lg p-3">
              <dt className="text-muted-foreground text-xs font-medium">Servings</dt>
              <dd className="font-semibold tabular-nums">{recipe.servings}</dd>
            </div>
          </dl>

          <section aria-labelledby="planned-heading">
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <h4 id="planned-heading" className="text-lg font-semibold">
                In your plan
              </h4>
              <span className="text-muted-foreground text-sm">{weekLabel}</span>
            </div>
            {plannedSlots.length === 0 ? (
              <p className="text-muted-foreground text-sm">Not planned in this week.</p>
            ) : (
              <>
                <p className="text-muted-foreground mb-2 text-sm">
                  Planned {plannedSlots.length === 1 ? 'once' : `${plannedSlots.length} times`} this
                  week.
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {plannedSlots.map((slot) => {
                    const { icon: Icon, chip } = MEAL_STYLES[mealOf(slot.key)]
                    return (
                      <li
                        key={slot.key}
                        className={cn(
                          'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-sm font-medium',
                          chip,
                        )}
                      >
                        <Icon className="size-4" aria-hidden="true" />
                        {describeSlot(slot.key)}
                      </li>
                    )
                  })}
                </ul>
              </>
            )}
          </section>

          <section>
            <div className="mb-2 flex items-baseline justify-between">
              <h4 className="text-lg font-semibold">Ingredients</h4>
              <span className="text-muted-foreground text-sm">
                {recipe.ingredients.length} {recipe.ingredients.length === 1 ? 'item' : 'items'}
              </span>
            </div>
            <ul>
              {recipe.ingredients.map((ingredient, index) => (
                <li key={`${ingredient.name}-${index}`}>
                  {index > 0 && <Separator />}
                  <div className="flex items-center justify-between gap-3 py-2.5 text-sm">
                    <span className="font-medium">{ingredient.name}</span>
                    <span className="text-muted-foreground tabular-nums">
                      {formatQuantity(ingredient.quantity, ingredient.unit)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </ScrollArea>

      <DeleteRecipeDialog
        title={recipe.title}
        plannedCount={plannedTotal}
        open={confirmingDelete}
        onOpenChange={setConfirmingDelete}
        onConfirm={confirmDelete}
      />
    </>
  )
}

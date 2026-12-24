import { useState } from 'react'
import { ChevronLeft, Minus, Plus } from 'lucide-react'

import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { ScrollArea } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import type { FakeRecipe } from '@/data/fakeRecipes'
import { formatMinutes, formatQuantity } from '@/lib/format'

type RecipeDetailsProps = {
  recipe: FakeRecipe
  onBack: () => void
}

export const RecipeDetails = ({ recipe, onBack }: RecipeDetailsProps) => {
  const [servings, setServings] = useState(recipe.servings)

  return (
    <>
      <div className="border-b p-2">
        <Button variant="ghost" className="h-10 px-2" onClick={onBack}>
          <ChevronLeft />
          All recipes
        </Button>
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-5 p-4">
          <div className="space-y-2">
            <h3 className="text-2xl leading-tight font-semibold tracking-tight">{recipe.title}</h3>
            {recipe.description && <p className="text-muted-foreground">{recipe.description}</p>}
            <div className="flex flex-wrap gap-1.5">
              {recipe.diet.map((tag) => (
                <Badge key={tag} variant="secondary">
                  {tag}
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
              <dd className="font-semibold">{recipe.difficulty}</dd>
            </div>
            <div className="bg-muted rounded-lg p-3">
              <dt className="text-muted-foreground text-xs font-medium">Servings</dt>
              <dd className="font-semibold tabular-nums">{recipe.servings}</dd>
            </div>
          </dl>

          <section>
            <div className="mb-2 flex items-baseline justify-between">
              <h4 className="text-lg font-semibold">Ingredients</h4>
              <span className="text-muted-foreground text-sm">
                {recipe.ingredients.length} items
              </span>
            </div>
            <ul>
              {recipe.ingredients.map((ingredient, index) => (
                <li key={ingredient.name}>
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

      <div className="bg-background space-y-3 border-t p-4">
        <div className="flex items-end gap-3">
          <div className="flex-1 space-y-1.5">
            <Label htmlFor="slot-select">Slot</Label>
            <Select defaultValue="wed-dinner">
              <SelectTrigger id="slot-select" className="h-10 w-full">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="wed-dinner">Wed 23 · Dinner</SelectItem>
                <SelectItem value="thu-lunch">Thu 24 · Lunch</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <span className="text-sm leading-none font-medium">Servings</span>
            <div
              role="group"
              aria-label="Servings"
              className="flex h-10 items-center rounded-lg border"
            >
              <Button
                variant="ghost"
                size="icon"
                className="size-10"
                aria-label="Fewer servings"
                disabled={servings <= 1}
                onClick={() => setServings((n) => n - 1)}
              >
                <Minus />
              </Button>
              <span
                className="w-8 text-center text-sm font-semibold tabular-nums"
                aria-live="polite"
              >
                {servings}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="size-10"
                aria-label="More servings"
                disabled={servings >= 12}
                onClick={() => setServings((n) => n + 1)}
              >
                <Plus />
              </Button>
            </div>
          </div>
        </div>

        <Button className="h-12 w-full text-base">Add to Wed 23 · Dinner</Button>
      </div>
    </>
  )
}

import { CalendarCheck, Clock } from 'lucide-react'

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
import type { FakeRecipe } from '@/data/fakeRecipes'
import { formatMinutes } from '@/lib/format'

type RecipeCardProps = {
  recipe: FakeRecipe
  onSelect: () => void
}

export const RecipeCard = ({ recipe, onSelect }: RecipeCardProps) => {
  return (
    <Card>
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
            variant={recipe.plannedAt ? 'outline' : 'default'}
            className="h-10 px-4"
            aria-label={`Add ${recipe.title}`}
          >
            {recipe.plannedAt ? 'Add again' : 'Add'}
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-3">
        <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-sm tabular-nums">
          <span className="flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden="true" />
            {formatMinutes(recipe.cookingTimeMinutes)}
          </span>
          <span>{recipe.difficulty}</span>
          <span>{recipe.servings} servings</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {recipe.diet.map((tag) => (
            <Badge key={tag} variant="secondary">
              {tag}
            </Badge>
          ))}
        </div>

        {recipe.plannedAt && (
          <p className="flex items-center gap-1.5 text-xs font-medium">
            <CalendarCheck className="size-3.5" aria-hidden="true" />
            Already planned: {recipe.plannedAt}
          </p>
        )}
      </CardContent>
    </Card>
  )
}

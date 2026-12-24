import { useState } from 'react'
import { Plus, Search } from 'lucide-react'

import { RecipeCard } from '@/components/recipes/RecipeCard'
import { RecipeDetails } from '@/components/recipes/RecipeDetails'
import { RecipeFilters } from '@/components/recipes/RecipeFilters'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { FAKE_RECIPES } from '@/data/fakeRecipes'

export const RecipesPanel = ({ onNewRecipe }: { onNewRecipe: () => void }) => {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const selected = FAKE_RECIPES.find((recipe) => recipe.id === selectedId)

  if (selected) {
    return <RecipeDetails recipe={selected} onBack={() => setSelectedId(null)} />
  }

  return (
    <>
      <div className="space-y-3 border-b p-4">
        <div className="bg-muted flex items-center justify-between gap-2 rounded-lg py-1 pr-1 pl-3 text-sm font-medium">
          <span>Adding to Wed 23 · Dinner</span>
          <Button variant="ghost" size="sm" className="h-8">
            Change slot
          </Button>
        </div>

        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Search by name or ingredient"
              aria-label="Search recipes"
              className="h-10 pl-9"
            />
          </div>
          <Button variant="outline" className="h-10 lg:hidden" onClick={onNewRecipe}>
            <Plus />
            New
          </Button>
        </div>
      </div>

      <ScrollArea className="min-h-0 flex-1">
        <div className="space-y-4 p-4">
          <RecipeFilters />

          <div className="flex items-center justify-between text-sm">
            <p className="text-muted-foreground">
              <strong className="text-foreground">12 recipes</strong> match dinner + vegetarian
            </p>
            <Button variant="ghost" size="sm">
              Clear filters
            </Button>
          </div>

          <ul className="space-y-3">
            {FAKE_RECIPES.map((recipe) => (
              <li key={recipe.id}>
                <RecipeCard recipe={recipe} onSelect={() => setSelectedId(recipe.id)} />
              </li>
            ))}
          </ul>
        </div>
      </ScrollArea>
    </>
  )
}

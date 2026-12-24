import { useState } from 'react'
import { CircleAlert, Plus, Search, SearchX } from 'lucide-react'

import { RecipeCard } from '@/components/recipes/RecipeCard'
import { RecipeDetails } from '@/components/recipes/RecipeDetails'
import { RecipeFilters } from '@/components/recipes/RecipeFilters'
import { RecipeListSkeleton } from '@/components/recipes/RecipeListSkeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Input } from '@/components/ui/input'
import { ScrollArea } from '@/components/ui/scroll-area'
import { SlotSelect } from '@/components/planner/SlotSelect'
import { useRecipesContext } from '@/hooks/useRecipesContext'
import { useWorkspace } from '@/hooks/useWorkspace'
import { DEFAULT_QUERY, hasActiveFilters, queryRecipes, type RecipeQuery } from '@/lib/recipeQuery'

export const RecipesPanel = () => {
  const { openNewRecipe: onNewRecipe } = useWorkspace()
  const recipesState = useRecipesContext()
  const [query, setQuery] = useState<RecipeQuery>(DEFAULT_QUERY)
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const updateQuery = (changes: Partial<RecipeQuery>) =>
    setQuery((current) => ({ ...current, ...changes }))

  const allRecipes = recipesState.status === 'success' ? recipesState.recipes : []
  const selected = allRecipes.find((recipe) => recipe.id === selectedId)

  if (selected) {
    return <RecipeDetails recipe={selected} onBack={() => setSelectedId(null)} />
  }

  const results = queryRecipes(allRecipes, query)
  const filtersActive = hasActiveFilters(query)

  const renderList = () => {
    if (recipesState.status === 'loading') return <RecipeListSkeleton />

    if (recipesState.status === 'error') {
      return (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertTitle>Recipes could not be loaded</AlertTitle>
          <AlertDescription>
            <p>{recipesState.message}</p>
            <Button variant="outline" size="sm" className="mt-2" onClick={recipesState.retry}>
              Try again
            </Button>
          </AlertDescription>
        </Alert>
      )
    }

    if (allRecipes.length === 0) {
      return (
        <Empty className="border">
          <EmptyHeader>
            <EmptyTitle>No recipes yet</EmptyTitle>
            <EmptyDescription>Add your first recipe with the New recipe button.</EmptyDescription>
          </EmptyHeader>
        </Empty>
      )
    }

    if (results.length === 0) {
      return (
        <Empty className="border">
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <SearchX />
            </EmptyMedia>
            <EmptyTitle>No recipes match</EmptyTitle>
            <EmptyDescription>Try a different search or remove some filters.</EmptyDescription>
          </EmptyHeader>
          <Button variant="outline" onClick={() => setQuery(DEFAULT_QUERY)}>
            Clear filters
          </Button>
        </Empty>
      )
    }

    return (
      <ul className="space-y-3">
        {results.map((recipe) => (
          <li key={recipe.id}>
            <RecipeCard recipe={recipe} onSelect={() => setSelectedId(recipe.id)} />
          </li>
        ))}
      </ul>
    )
  }

  const isReady = recipesState.status === 'success'

  return (
    <>
      <div className="space-y-3 border-b p-4">
        <div className="bg-muted flex items-center gap-3 rounded-lg py-1 pr-1 pl-3 text-sm font-medium">
          <span className="shrink-0">Adding to</span>
          <SlotSelect className="bg-background h-9" />
        </div>
        <p className="text-muted-foreground hidden text-xs lg:block">
          Tip: drag a recipe onto a slot in the planner, or press Add.
        </p>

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
              value={query.search}
              disabled={!isReady}
              onChange={(event) => updateQuery({ search: event.target.value })}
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
          {isReady && (
            <>
              <RecipeFilters query={query} onChange={updateQuery} />

              <div className="flex items-center justify-between text-sm">
                <p className="text-muted-foreground" aria-live="polite">
                  <strong className="text-foreground">
                    {results.length} {results.length === 1 ? 'recipe' : 'recipes'}
                  </strong>
                  {filtersActive && ` of ${allRecipes.length}`}
                </p>
                <Button
                  variant="ghost"
                  size="sm"
                  disabled={!filtersActive}
                  onClick={() => setQuery(DEFAULT_QUERY)}
                >
                  Clear filters
                </Button>
              </div>
            </>
          )}

          {renderList()}
        </div>
      </ScrollArea>
    </>
  )
}

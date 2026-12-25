import { useState } from 'react'
import { BookPlus, CircleAlert, Plus, Search, SearchX } from 'lucide-react'

import { RecipeCard } from '@/components/recipes/RecipeCard'
import { RecipeDetails } from '@/components/recipes/RecipeDetails'
import { FilterPopover } from '@/components/recipes/FilterPopover'
import { RecipeListSkeleton } from '@/components/recipes/RecipeListSkeleton'
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert'
import { Button } from '@/components/ui/button'
import { Empty, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from '@/components/ui/empty'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useRecipesContext } from '@/hooks/useRecipesContext'
import { isCustomRecipe } from '@/lib/customRecipe'
import { useWorkspace } from '@/hooks/useWorkspace'
import {
  DEFAULT_QUERY,
  hasActiveFilters,
  queryRecipes,
  type RecipeQuery,
  type SortKey,
} from '@/lib/recipeQuery'

export const RecipesPanel = () => {
  const { openNewRecipe: onNewRecipe, selectedRecipeId: selectedId, selectRecipe } = useWorkspace()
  const recipesState = useRecipesContext()
  const [query, setQuery] = useState<RecipeQuery>(DEFAULT_QUERY)

  const updateQuery = (changes: Partial<RecipeQuery>) =>
    setQuery((current) => ({ ...current, ...changes }))

  const clearFilters = () => setQuery((current) => ({ ...DEFAULT_QUERY, sort: current.sort }))

  const allRecipes = recipesState.recipes
  const selected = allRecipes.find((recipe) => recipe.id === selectedId)

  if (selected) {
    return <RecipeDetails recipe={selected} onBack={() => selectRecipe(null)} />
  }

  const results = queryRecipes(allRecipes, query)
  const filtersActive = hasActiveFilters(query)

  const hasCustom = allRecipes.some(isCustomRecipe)

  const renderList = () => {
    if (recipesState.status === 'loading') return <RecipeListSkeleton />

    const loadError =
      recipesState.status === 'error' ? (
        <Alert variant="destructive">
          <CircleAlert />
          <AlertTitle>Recipes could not be loaded</AlertTitle>
          <AlertDescription>
            <p>
              {recipesState.message}
              {allRecipes.length > 0 && ' Showing your own recipes only.'}
            </p>
            <Button variant="outline" size="sm" className="mt-2" onClick={recipesState.retry}>
              Try again
            </Button>
          </AlertDescription>
        </Alert>
      ) : null

    if (allRecipes.length === 0) {
      return (
        loadError ?? (
          <Empty className="border">
            <EmptyHeader>
              <EmptyTitle>No recipes yet</EmptyTitle>
              <EmptyDescription>Add your first recipe with the New recipe button.</EmptyDescription>
            </EmptyHeader>
          </Empty>
        )
      )
    }

    if (results.length === 0) {
      const noOwnRecipes = query.mine && !hasCustom
      return (
        <div className="space-y-4">
          {loadError}
          <Empty className="border">
            <EmptyHeader>
              <EmptyMedia variant="icon">{noOwnRecipes ? <BookPlus /> : <SearchX />}</EmptyMedia>
              <EmptyTitle>
                {noOwnRecipes ? 'No recipes of your own yet' : 'No recipes match'}
              </EmptyTitle>
              <EmptyDescription>
                {noOwnRecipes
                  ? 'Recipes you add will show up here.'
                  : 'Try a different search or remove some filters.'}
              </EmptyDescription>
            </EmptyHeader>
            {noOwnRecipes ? (
              <Button onClick={onNewRecipe}>
                <Plus />
                New recipe
              </Button>
            ) : (
              <Button variant="outline" onClick={clearFilters}>
                Clear filters
              </Button>
            )}
          </Empty>
        </div>
      )
    }

    return (
      <div className="space-y-4">
        {loadError}
        <ul className="space-y-3">
          {results.map((recipe) => (
            <li key={recipe.id}>
              <RecipeCard recipe={recipe} onSelect={() => selectRecipe(recipe.id)} />
            </li>
          ))}
        </ul>
      </div>
    )
  }

  const isReady =
    recipesState.status === 'success' || (recipesState.status === 'error' && allRecipes.length > 0)

  return (
    <>
      <div className="space-y-3 border-b p-4">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search
              className="text-muted-foreground pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2"
              aria-hidden="true"
            />
            <Input
              type="search"
              placeholder="Search recipes"
              id="recipe-search"
              aria-label="Search recipes"
              className="h-10 pl-9"
              value={query.search}
              disabled={!isReady}
              onChange={(event) => updateQuery({ search: event.target.value })}
            />
          </div>
          <FilterPopover
            query={query}
            disabled={!isReady}
            onApply={(values) => updateQuery(values)}
          />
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
              <div className="flex items-center justify-between gap-2 text-sm">
                <p className="text-muted-foreground" aria-live="polite">
                  <strong className="text-foreground">
                    {results.length} {results.length === 1 ? 'recipe' : 'recipes'}
                  </strong>
                  {filtersActive && ` of ${allRecipes.length}`}
                </p>
                <div className="flex items-center gap-1">
                  <Select
                    value={query.sort}
                    onValueChange={(value) => updateQuery({ sort: value as SortKey })}
                  >
                    <SelectTrigger
                      aria-label="Sort recipes"
                      className="w-40 border-0 shadow-none data-[size=default]:h-9"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent align="end">
                      <SelectItem value="name">Name (A to Z)</SelectItem>
                      <SelectItem value="time">Quickest first</SelectItem>
                      <SelectItem value="difficulty">Easiest first</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="ghost"
                    size="sm"
                    disabled={!filtersActive}
                    onClick={clearFilters}
                  >
                    Clear filters
                  </Button>
                </div>
              </div>
            </>
          )}

          {renderList()}
        </div>
      </ScrollArea>
    </>
  )
}

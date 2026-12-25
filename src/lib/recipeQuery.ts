import { isCustomRecipe } from '@/lib/customRecipe'
import type { Diet, Difficulty, MealType, Recipe } from '@/schemas/recipe'

export type TimeLimit = 'any' | '20' | '40'
export type SortKey = 'name' | 'time' | 'difficulty'

export type RecipeQuery = {
  search: string
  meal: MealType | null
  diets: Diet[]
  time: TimeLimit
  mine: boolean
  sort: SortKey
}

export const DEFAULT_QUERY: RecipeQuery = {
  search: '',
  meal: null,
  diets: [],
  time: 'any',
  mine: false,
  sort: 'name',
}

const DIFFICULTY_ORDER: Record<Difficulty, number> = { easy: 0, medium: 1, hard: 2 }

export const hasActiveFilters = (query: RecipeQuery) =>
  query.search.trim() !== '' ||
  query.meal !== null ||
  query.diets.length > 0 ||
  query.time !== 'any' ||
  query.mine

const matchesSearch = (recipe: Recipe, search: string) => {
  const text = search.trim().toLowerCase()
  if (!text) return true
  return (
    recipe.title.toLowerCase().includes(text) ||
    recipe.ingredients.some((ingredient) => ingredient.name.toLowerCase().includes(text))
  )
}

const matchesTime = (recipe: Recipe, time: TimeLimit) => {
  if (time === 'any') return true
  // unknown time can't be promised as quick, so it is left out
  if (recipe.cookingTimeMinutes === null) return false
  return recipe.cookingTimeMinutes <= Number(time)
}

const compareTime = (a: Recipe, b: Recipe) => {
  // recipes without a time always go to the end
  if (a.cookingTimeMinutes === null && b.cookingTimeMinutes === null) return 0
  if (a.cookingTimeMinutes === null) return 1
  if (b.cookingTimeMinutes === null) return -1
  return a.cookingTimeMinutes - b.cookingTimeMinutes
}

const compareRecipes = (sort: SortKey) => (a: Recipe, b: Recipe) => {
  const byName = a.title.localeCompare(b.title)
  if (sort === 'time') return compareTime(a, b) || byName
  if (sort === 'difficulty') {
    return DIFFICULTY_ORDER[a.difficulty] - DIFFICULTY_ORDER[b.difficulty] || byName
  }
  return byName
}

export const queryRecipes = (recipes: Recipe[], query: RecipeQuery) =>
  recipes
    .filter(
      (recipe) =>
        matchesSearch(recipe, query.search) &&
        (query.meal === null || recipe.mealTypes.includes(query.meal)) &&
        query.diets.every((diet) => recipe.diet.includes(diet)) &&
        matchesTime(recipe, query.time) &&
        (!query.mine || isCustomRecipe(recipe)),
    )
    .sort(compareRecipes(query.sort))

export type FilterValues = Pick<RecipeQuery, 'meal' | 'diets' | 'time' | 'mine'>

export const pickFilters = (query: RecipeQuery): FilterValues => ({
  meal: query.meal,
  diets: query.diets,
  time: query.time,
  mine: query.mine,
})

export const countActiveFilters = (values: FilterValues) =>
  (values.meal ? 1 : 0) +
  values.diets.length +
  (values.time !== 'any' ? 1 : 0) +
  (values.mine ? 1 : 0)

import { recipeSchema, type Recipe } from '@/schemas/recipe'

const FAKE_DELAY_MS = 800

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms))

export const parseRecipes = (data: unknown): Recipe[] => {
  if (!Array.isArray(data)) {
    throw new Error('Recipe data is not a list')
  }

  const recipes: Recipe[] = []
  for (const item of data) {
    const result = recipeSchema.safeParse(item)
    if (result.success) {
      recipes.push(result.data)
    } else {
      console.warn('Skipped an invalid recipe', item, result.error.issues)
    }
  }
  return recipes
}

export const fetchRecipes = async (): Promise<Recipe[]> => {
  await wait(FAKE_DELAY_MS)

  // open the app with ?fail=1 to see the error state
  if (new URLSearchParams(window.location.search).has('fail')) {
    throw new Error('Could not load recipes')
  }

  const response = await fetch(`${import.meta.env.BASE_URL}recipes.json`)
  if (!response.ok) {
    throw new Error(`Could not load recipes (${response.status})`)
  }

  return parseRecipes(await response.json())
}

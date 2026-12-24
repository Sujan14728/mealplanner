import { useCallback, useEffect, useState } from 'react'

import { fetchRecipes } from '@/api/recipes'
import type { Recipe } from '@/schemas/recipe'

type RecipesState =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; recipes: Recipe[] }

export const useRecipes = () => {
  const [state, setState] = useState<RecipesState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    let cancelled = false

    fetchRecipes()
      .then((recipes) => {
        if (!cancelled) setState({ status: 'success', recipes })
      })
      .catch((error: unknown) => {
        if (cancelled) return
        const message = error instanceof Error ? error.message : 'Something went wrong'
        setState({ status: 'error', message })
      })

    return () => {
      cancelled = true
    }
  }, [attempt])

  const retry = useCallback(() => {
    setState({ status: 'loading' })
    setAttempt((n) => n + 1)
  }, [])

  return { ...state, retry }
}

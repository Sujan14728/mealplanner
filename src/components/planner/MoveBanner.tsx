import { useEffect } from 'react'

import { Button } from '@/components/ui/button'
import { usePlan } from '@/hooks/usePlan'
import { useRecipeLookup } from '@/hooks/useRecipeLookup'
import { describeSlot } from '@/lib/week'

export const MoveBanner = () => {
  const { plan, movingFrom, cancelMove } = usePlan()
  const lookup = useRecipeLookup()

  useEffect(() => {
    if (!movingFrom) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') cancelMove()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [movingFrom, cancelMove])

  if (!movingFrom) return null

  const recipeId = plan[movingFrom]
  const title = (recipeId && lookup(recipeId)?.title) || 'recipe'

  return (
    <div
      role="status"
      className="bg-primary text-primary-foreground mb-4 flex items-center justify-between gap-3 rounded-lg py-2 pr-2 pl-4 text-sm"
    >
      <p>
        Moving <strong>{title}</strong> from {describeSlot(movingFrom)}. Choose a new slot.
      </p>
      <Button variant="secondary" size="sm" className="h-8 shrink-0" onClick={cancelMove}>
        Cancel
      </Button>
    </div>
  )
}

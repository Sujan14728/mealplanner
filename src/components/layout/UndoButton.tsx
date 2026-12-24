import { Undo2 } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { usePlan } from '@/hooks/usePlan'

export const UndoButton = () => {
  const { undoLabel, undo } = usePlan()

  return (
    <Button
      variant="outline"
      className="h-10 px-3"
      disabled={!undoLabel}
      aria-label={undoLabel ? `Undo: ${undoLabel}` : 'Undo'}
      title={undoLabel ? `Undo: ${undoLabel}` : 'Nothing to undo'}
      onClick={undo}
    >
      <Undo2 />
      <span className="hidden sm:inline">Undo</span>
    </Button>
  )
}

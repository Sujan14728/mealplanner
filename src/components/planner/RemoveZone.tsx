import type { ReactNode } from 'react'
import { useDndContext, useDroppable } from '@dnd-kit/core'
import { Trash2 } from 'lucide-react'

import { cn } from '@/lib/utils'
import { TRASH_ID, type DragData, type DropData } from '@/lib/dnd'

export const RemoveZone = ({ children }: { children: ReactNode }) => {
  const { active } = useDndContext()
  const draggingSlot = (active?.data.current as DragData | undefined)?.type === 'slot'

  const { setNodeRef, isOver } = useDroppable({
    id: TRASH_ID,
    disabled: !draggingSlot,
    data: { type: 'trash', label: 'Remove from plan' } satisfies DropData,
  })

  return (
    <div
      ref={setNodeRef}
      className={cn(
        'flex h-9 items-center rounded-lg px-3 text-sm',
        draggingSlot &&
          'border-destructive text-destructive gap-2 border-2 border-dashed font-medium',
        isOver && 'bg-destructive/10',
      )}
    >
      {draggingSlot ? (
        <>
          <Trash2 className="size-4" aria-hidden="true" />
          Drop here to remove
        </>
      ) : (
        children
      )}
    </div>
  )
}

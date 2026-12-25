import { useState, type ReactNode } from 'react'
import {
  DndContext,
  DragOverlay,
  KeyboardSensor,
  MouseSensor,
  TouchSensor,
  useSensor,
  useSensors,
  type Announcements,
  type DragEndEvent,
  type DragStartEvent,
} from '@dnd-kit/core'

import { usePlan } from '@/hooks/usePlan'
import {
  collisionDetection,
  keyboardCoordinateGetter,
  type DragData,
  type DropData,
} from '@/lib/dnd'

const announcements: Announcements = {
  onDragStart: ({ active }) => `Picked up ${(active.data.current as DragData).title}.`,
  onDragOver: ({ active, over }) => {
    const title = (active.data.current as DragData).title
    return over
      ? `${title} is over ${(over.data.current as DropData).label}.`
      : `${title} is not over a slot.`
  },
  onDragEnd: ({ active, over }) => {
    const title = (active.data.current as DragData).title
    return over
      ? `Dropped ${title} on ${(over.data.current as DropData).label}.`
      : `${title} was dropped outside the planner and nothing changed.`
  },
  onDragCancel: ({ active }) => `Moving ${(active.data.current as DragData).title} was cancelled.`,
}

const screenReaderInstructions = {
  draggable:
    'To pick up a planned meal, press space. Use the arrow keys to choose another slot, press space to drop it, or escape to cancel.',
}

export const PlannerDnd = ({ children }: { children: ReactNode }) => {
  const { placeRecipe, moveRecipe, removeRecipe } = usePlan()
  const [activeTitle, setActiveTitle] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 8 } }),
    useSensor(TouchSensor, { activationConstraint: { delay: 250, tolerance: 5 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: keyboardCoordinateGetter,
      keyboardCodes: { start: ['Space'], cancel: ['Escape'], end: ['Space', 'Enter'] },
    }),
  )

  const handleDragStart = ({ active }: DragStartEvent) => {
    setActiveTitle((active.data.current as DragData).title)
  }

  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveTitle(null)

    const drag = active.data.current as DragData | undefined
    const drop = over?.data.current as DropData | undefined
    if (!drag || !drop) return

    if (drop.type === 'trash') {
      if (drag.type === 'slot') removeRecipe(drag.slot)
    } else if (drag.type === 'recipe') {
      placeRecipe(drag.recipeId, drop.slot)
    } else {
      moveRecipe(drag.slot, drop.slot)
    }
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={collisionDetection}
      accessibility={{ announcements, screenReaderInstructions }}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={() => setActiveTitle(null)}
    >
      {children}
      <DragOverlay dropAnimation={null}>
        {activeTitle && (
          <div className="bg-card max-w-56 rounded-xl border-2 p-3 text-sm font-semibold shadow-lg">
            <span className="line-clamp-2">{activeTitle}</span>
          </div>
        )}
      </DragOverlay>
    </DndContext>
  )
}

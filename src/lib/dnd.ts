import {
  pointerWithin,
  rectIntersection,
  type CollisionDetection,
  type KeyboardCoordinateGetter,
} from '@dnd-kit/core'

import type { SlotKey } from '@/lib/week'

export type DragData =
  | { type: 'recipe'; recipeId: string; title: string }
  | { type: 'slot'; slot: SlotKey; title: string }

export type DropData =
  { type: 'slot'; slot: SlotKey; label: string } | { type: 'trash'; label: string }

export const dragSlotId = (slot: SlotKey) => `drag-slot:${slot}`
export const dragRecipeId = (recipeId: string) => `drag-recipe:${recipeId}`
export const dropSlotId = (slot: SlotKey) => `drop:${slot}`
export const TRASH_ID = 'drop:trash'

export const collisionDetection: CollisionDetection = (args) => {
  const underPointer = pointerWithin(args)
  return underPointer.length > 0 ? underPointer : rectIntersection(args)
}

const ARROW_KEYS = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight']

export const keyboardCoordinateGetter: KeyboardCoordinateGetter = (
  event,
  { context: { active, collisionRect, droppableRects, droppableContainers } },
) => {
  if (!ARROW_KEYS.includes(event.code)) return undefined
  event.preventDefault()
  if (!active || !collisionRect) return undefined

  const fromX = collisionRect.left + collisionRect.width / 2
  const fromY = collisionRect.top + collisionRect.height / 2
  const horizontal = event.code === 'ArrowLeft' || event.code === 'ArrowRight'

  let best: { score: number; x: number; y: number } | null = null

  for (const container of droppableContainers.getEnabled()) {
    const rect = droppableRects.get(container.id)
    if (!rect) continue

    const toX = rect.left + rect.width / 2
    const toY = rect.top + rect.height / 2
    const dx = toX - fromX
    const dy = toY - fromY

    const inDirection =
      (event.code === 'ArrowRight' && dx > 8) ||
      (event.code === 'ArrowLeft' && dx < -8) ||
      (event.code === 'ArrowDown' && dy > 8) ||
      (event.code === 'ArrowUp' && dy < -8)
    if (!inDirection) continue

    const along = horizontal ? Math.abs(dx) : Math.abs(dy)
    const across = horizontal ? Math.abs(dy) : Math.abs(dx)
    const score = along + across * 2

    if (!best || score < best.score) {
      best = {
        score,
        x: toX - collisionRect.width / 2,
        y: toY - collisionRect.height / 2,
      }
    }
  }

  return best ? { x: best.x, y: best.y } : undefined
}

import { Plus } from 'lucide-react'

import { Button } from '@/components/ui/button'

type PlannerSlotProps = {
  title?: string
  meta?: string
  ariaLabel: string
}

export const PlannerSlot = ({ title, meta, ariaLabel }: PlannerSlotProps) => {
  if (!title) {
    return (
      <Button
        variant="outline"
        aria-label={ariaLabel}
        className="text-muted-foreground hover:border-ring h-auto min-h-24 w-full flex-col rounded-xl border-2 border-dashed bg-transparent"
      >
        <Plus aria-hidden="true" />
        Add
      </Button>
    )
  }

  return (
    <Button
      variant="outline"
      aria-label={ariaLabel}
      className="bg-card text-card-foreground h-auto min-h-24 w-full flex-col items-stretch justify-between gap-2 rounded-xl p-2.5 text-left whitespace-normal shadow-xs hover:shadow-md"
    >
      <span className="line-clamp-3 text-sm leading-snug font-semibold">{title}</span>
      <span className="text-muted-foreground text-xs font-normal tabular-nums">{meta}</span>
    </Button>
  )
}

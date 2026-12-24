import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { usePlan } from '@/hooks/usePlan'
import { ALL_SLOTS, describeSlot, type SlotKey } from '@/lib/week'
import { cn } from '@/lib/utils'

type SlotSelectProps = {
  id?: string
  className?: string
}

export const SlotSelect = ({ id, className }: SlotSelectProps) => {
  const { plan, targetSlot, chooseTarget } = usePlan()

  return (
    <Select value={targetSlot} onValueChange={(value) => chooseTarget(value as SlotKey)}>
      <SelectTrigger id={id} aria-label="Slot" className={cn('h-10 w-full', className)}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {ALL_SLOTS.map((slot) => (
          <SelectItem key={slot.key} value={slot.key}>
            {describeSlot(slot.key)}
            {plan[slot.key] && ' (replaces)'}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}

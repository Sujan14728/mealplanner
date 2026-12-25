import { useState } from 'react'
import { FileDown } from 'lucide-react'
import { toast } from 'sonner'

import { Button } from '@/components/ui/button'
import { usePlan } from '@/hooks/usePlan'
import { useRecipeLookup } from '@/hooks/useRecipeLookup'
import { useRecipesContext } from '@/hooks/useRecipesContext'
import { cn } from '@/lib/utils'
import { downloadWeekPdf, planCell } from '@/lib/weekPdf'

export const ExportButton = ({ className }: { className?: string }) => {
  const { days, plan, plannedCount, slots, weekLabel, weekStart } = usePlan()
  const lookup = useRecipeLookup()
  const { status } = useRecipesContext()
  const [busy, setBusy] = useState(false)

  const exportPdf = async () => {
    setBusy(true)
    try {
      await downloadWeekPdf({
        days,
        weekLabel,
        weekStart,
        plannedCount,
        totalSlots: slots.length,
        getRecipe: (day, meal) => lookup(planCell(plan, day, meal) ?? ''),
      })
      toast.success('PDF saved')
    } catch {
      toast.error('Could not create the PDF')
    } finally {
      setBusy(false)
    }
  }

  return (
    <Button
      variant="outline"
      className={cn('h-10 px-3', className)}
      aria-label="Download week as PDF"
      title="Download this week's plan as a printable PDF"
      disabled={busy || status === 'loading'}
      onClick={exportPdf}
    >
      <FileDown />
      <span className="hidden xl:inline">PDF</span>
    </Button>
  )
}

import { useState } from 'react'
import { X } from 'lucide-react'

import { PanelContent } from '@/components/layout/PanelContent'
import { Button } from '@/components/ui/button'
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { PANEL_TITLES, type PanelId } from '@/types/workspace'

type BottomSheetProps = {
  panel: PanelId | null
  onClose: () => void
  onNewRecipe: () => void
}

export const BottomSheet = ({ panel, onClose, onNewRecipe }: BottomSheetProps) => {
  const [lastPanel, setLastPanel] = useState<PanelId>('recipes')
  if (panel && panel !== lastPanel) setLastPanel(panel)

  return (
    <Sheet
      open={panel !== null}
      onOpenChange={(open) => {
        if (!open) onClose()
      }}
    >
      <SheetContent
        side="bottom"
        showCloseButton={false}
        aria-describedby={undefined}
        className="gap-0 rounded-t-2xl p-0 data-[side=bottom]:h-[85dvh]"
      >
        <SheetHeader className="flex-row items-center justify-between border-b">
          <SheetTitle className="text-lg font-semibold tracking-tight">
            {PANEL_TITLES[lastPanel]}
          </SheetTitle>
          <SheetClose asChild>
            <Button variant="outline" size="icon" className="size-10" aria-label="Close panel">
              <X />
            </Button>
          </SheetClose>
        </SheetHeader>

        <div className="flex min-h-0 flex-1 flex-col">
          <PanelContent panel={lastPanel} onNewRecipe={onNewRecipe} />
        </div>
      </SheetContent>
    </Sheet>
  )
}

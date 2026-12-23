import type { ReactNode } from 'react'
import { X } from 'lucide-react'
import { motion } from 'motion/react'

import { Button } from '@/components/ui/button'
import { ScrollArea } from '@/components/ui/scroll-area'

const PANEL_WIDTH = 432

type SidePanelProps = {
  title: string
  onClose: () => void
  children: ReactNode
}

export const SidePanel = ({ title, onClose, children }: SidePanelProps) => {
  return (
    <motion.aside
      aria-labelledby="side-panel-title"
      initial={{ width: 0 }}
      animate={{ width: PANEL_WIDTH }}
      exit={{ width: 0 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="bg-background shrink-0 overflow-hidden border-l"
    >
      <div className="flex h-full flex-col" style={{ width: PANEL_WIDTH }}>
        <div className="flex items-center justify-between gap-2 border-b p-4">
          <h2 id="side-panel-title" className="text-lg font-semibold tracking-tight">
            {title}
          </h2>
          <Button
            variant="outline"
            size="icon"
            className="size-10"
            aria-label="Close panel"
            onClick={onClose}
          >
            <X />
          </Button>
        </div>

        <ScrollArea className="min-h-0 flex-1">{children}</ScrollArea>
      </div>
    </motion.aside>
  )
}

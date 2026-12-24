import { ScrollArea } from '@/components/ui/scroll-area'

export const ShoppingPanel = () => {
  return (
    <ScrollArea className="min-h-0 flex-1">
      <ul className="space-y-2 p-4">
        {Array.from({ length: 30 }, (_, i) => (
          <li key={i} className="text-muted-foreground rounded-lg border p-3 text-sm">
            Shopping item placeholder {i + 1}
          </li>
        ))}
      </ul>
    </ScrollArea>
  )
}

import { Checkbox } from '@/components/ui/checkbox'
import type { ShoppingGroupData } from '@/lib/shopping'
import { cn } from '@/lib/utils'

type ShoppingGroupProps = {
  group: ShoppingGroupData
  checked: Set<string>
  onToggle: (id: string) => void
}

export const ShoppingGroup = ({ group, checked, onToggle }: ShoppingGroupProps) => {
  return (
    <section>
      <div className="flex items-baseline justify-between">
        <h4 className="text-sm font-semibold">{group.category}</h4>
        <span className="text-muted-foreground text-xs tabular-nums">
          {group.items.length} {group.items.length === 1 ? 'item' : 'items'}
        </span>
      </div>

      <ul className="mt-1">
        {group.items.map((item) => {
          const isChecked = checked.has(item.id)
          return (
            <li key={item.id}>
              <label className="hover:bg-muted -mx-2 flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-2">
                <Checkbox
                  checked={isChecked}
                  onCheckedChange={() => onToggle(item.id)}
                  className="size-5"
                />
                <span className="min-w-0 flex-1">
                  <span
                    className={cn(
                      'block text-sm font-medium',
                      isChecked && 'text-muted-foreground line-through',
                    )}
                  >
                    {item.name}
                  </span>
                  {item.note && (
                    <span className="text-muted-foreground block text-xs">{item.note}</span>
                  )}
                </span>
                <span
                  className={cn(
                    'text-right text-sm font-medium tabular-nums',
                    isChecked && 'text-muted-foreground line-through',
                  )}
                >
                  {item.label}
                </span>
              </label>
            </li>
          )
        })}
      </ul>
    </section>
  )
}

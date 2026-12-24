import { useEffect, useState, type ReactNode } from 'react'
import { toast } from 'sonner'

import { ShoppingContext } from '@/context/shoppingContext'
import { usePlan } from '@/hooks/usePlan'
import { useRecipeLookup } from '@/hooks/useRecipeLookup'
import { buildShoppingList, shoppingListToText } from '@/lib/shopping'
import { loadStored, saveStored } from '@/lib/storage'
import { storedCheckedSchema } from '@/schemas/stored'

export const ShoppingProvider = ({ children }: { children: ReactNode }) => {
  const { plan } = usePlan()
  const lookup = useRecipeLookup()
  const [checked, setChecked] = useState<Set<string>>(
    () => new Set(loadStored('checked', storedCheckedSchema, [])),
  )

  useEffect(() => {
    saveStored('checked', [...checked])
  }, [checked])

  const groups = buildShoppingList(plan, lookup)
  const items = groups.flatMap((group) => group.items)
  const checkedCount = items.filter((item) => checked.has(item.id)).length

  const toggleItem = (id: string) => {
    setChecked((current) => {
      const next = new Set(current)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  const copyList = async () => {
    const text = shoppingListToText(groups, checked)
    if (!text) {
      toast('Nothing left to copy')
      return
    }
    try {
      await navigator.clipboard.writeText(text)
      toast.success('Shopping list copied')
    } catch {
      toast.error('Could not copy the list')
    }
  }

  return (
    <ShoppingContext
      value={{
        groups,
        itemCount: items.length,
        checkedCount,
        remainingCount: items.length - checkedCount,
        checked,
        toggleItem,
        copyList,
      }}
    >
      {children}
    </ShoppingContext>
  )
}

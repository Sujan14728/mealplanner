import { createContext } from 'react'

import type { ShoppingGroupData } from '@/lib/shopping'

export type ShoppingContextValue = {
  groups: ShoppingGroupData[]
  itemCount: number
  checkedCount: number
  remainingCount: number
  checked: Set<string>
  toggleItem: (id: string) => void
  copyList: () => Promise<void>
}

export const ShoppingContext = createContext<ShoppingContextValue | null>(null)

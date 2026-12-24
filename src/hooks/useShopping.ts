import { useContext } from 'react'

import { ShoppingContext } from '@/context/shoppingContext'

export const useShopping = () => {
  const value = useContext(ShoppingContext)
  if (!value) throw new Error('useShopping must be used inside ShoppingProvider')
  return value
}

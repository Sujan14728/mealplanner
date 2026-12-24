import { useContext } from 'react'

import { PlanContext } from '@/context/planContext'

export const usePlan = () => {
  const value = useContext(PlanContext)
  if (!value) throw new Error('usePlan must be used inside PlanProvider')
  return value
}

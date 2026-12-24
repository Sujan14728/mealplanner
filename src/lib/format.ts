export const formatMinutes = (minutes: number | null) => {
  if (minutes === null) return 'Time not set'
  if (minutes === 0) return 'No cooking'
  if (minutes < 60) return `${minutes} min`

  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest === 0 ? `${hours} h` : `${hours} h ${rest} min`
}

const FRACTIONS: Record<number, string> = { 0.25: '¼', 0.5: '½', 0.75: '¾' }

const formatNumber = (value: number) => {
  const whole = Math.floor(value)
  const fraction = FRACTIONS[value - whole]
  if (fraction) return whole === 0 ? fraction : `${whole}${fraction}`
  return String(value)
}

const COUNTABLE_UNITS: Record<string, [string, string]> = {
  piece: ['', ''],
  clove: ['clove', 'cloves'],
  slice: ['slice', 'slices'],
}

export const formatQuantity = (quantity: number | null, unit: string | null) => {
  if (quantity === null) return 'To taste'
  if (!unit) return formatNumber(quantity)

  const countable = COUNTABLE_UNITS[unit]
  if (!countable) return `${formatNumber(quantity)} ${unit}`

  const label = quantity > 1 ? countable[1] : countable[0]
  return label ? `${formatNumber(quantity)} ${label}` : formatNumber(quantity)
}

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1)

export const formatServings = (servings: number) =>
  `${servings} ${servings === 1 ? 'serving' : 'servings'}`

import type { z } from 'zod'

const PREFIX = 'mise:v1:'

export const loadStored = <S extends z.ZodType>(
  key: string,
  schema: S,
  fallback: z.output<S>,
): z.output<S> => {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (raw === null) return fallback
    const result = schema.safeParse(JSON.parse(raw))
    return result.success ? result.data : fallback
  } catch {
    return fallback
  }
}

export const saveStored = (key: string, value: unknown) => {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    return
  }
}

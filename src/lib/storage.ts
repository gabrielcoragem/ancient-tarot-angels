import { useCallback, useEffect, useState } from 'react'

const PREFIX = 'atota:'

export function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function save<T>(key: string, value: T) {
  localStorage.setItem(PREFIX + key, JSON.stringify(value))
  window.dispatchEvent(new CustomEvent('atota-storage', { detail: key }))
}

/** Erase everything except the member's profile. */
export function clearProgress() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(PREFIX) && k !== PREFIX + 'profile')
    .forEach((k) => localStorage.removeItem(k))
  window.dispatchEvent(new CustomEvent('atota-storage', { detail: '*' }))
}

export function clearAll() {
  Object.keys(localStorage)
    .filter((k) => k.startsWith(PREFIX))
    .forEach((k) => localStorage.removeItem(k))
  window.dispatchEvent(new CustomEvent('atota-storage', { detail: '*' }))
}

/** useState backed by localStorage, kept in sync across components. */
export function useStored<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => load(key, fallback))

  useEffect(() => {
    const onChange = (e: Event) => {
      const changed = (e as CustomEvent<string>).detail
      if (changed === key || changed === '*') setValue(load(key, fallback))
    }
    window.addEventListener('atota-storage', onChange)
    return () => window.removeEventListener('atota-storage', onChange)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  const update = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved = typeof next === 'function' ? (next as (p: T) => T)(load(key, fallback)) : next
      save(key, resolved)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [key],
  )

  return [value, update] as const
}

export type Profile = {
  name: string
  email: string
  birthDate: string // yyyy-mm-dd
  joinedAt: string
}

export type GuideEntry = {
  id: string
  question: string
  cardId: number
  /** All cards drawn (multi-card spreads). Older entries only have cardId. */
  cardIds?: number[]
  spread?: string
  area: string
  askedAt: string
}

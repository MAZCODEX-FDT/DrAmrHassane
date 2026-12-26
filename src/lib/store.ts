import { useSyncExternalStore } from 'react'
import { defaultContent, type SiteContent } from './content'

// Tiny persisted store. Data lives in this browser's localStorage only.
// Swap these functions for API calls (Supabase, Firebase, own backend) before going live.

export function createStore<T>(key: string, initial: () => T, merge?: (saved: T, fresh: T) => T) {
  let state: T
  try {
    const raw = localStorage.getItem(key)
    state = raw ? (merge ? merge(JSON.parse(raw) as T, initial()) : (JSON.parse(raw) as T)) : initial()
  } catch {
    state = initial()
  }
  const listeners = new Set<() => void>()
  const persist = () => {
    try {
      localStorage.setItem(key, JSON.stringify(state))
    } catch {
      /* storage unavailable: keep in memory */
    }
  }
  window.addEventListener('storage', (e) => {
    if (e.key === key && e.newValue) {
      state = JSON.parse(e.newValue) as T
      listeners.forEach((l) => l())
    }
  })
  return {
    get: () => state,
    set(next: T | ((prev: T) => T)) {
      state = typeof next === 'function' ? (next as (p: T) => T)(state) : next
      persist()
      listeners.forEach((l) => l())
    },
    reset() {
      state = initial()
      persist()
      listeners.forEach((l) => l())
    },
    subscribe(l: () => void) {
      listeners.add(l)
      return () => listeners.delete(l)
    },
  }
}

// Merge saved content over defaults so fields added in later versions still exist.
export const contentStore = createStore<SiteContent>('clinic.content.v1', () => structuredClone(defaultContent), (saved, fresh) => {
  const merged = { ...fresh, ...saved }
  // Browsers that saved content before 25 Dec 2026 still hold the old misspelling of the doctor's name.
  if (merged.doctorName.en === 'Dr. Amr Hassane') merged.doctorName = { ...merged.doctorName, en: fresh.doctorName.en }
  // Likewise for the placeholder numbers used until 26 Dec 2026.
  if (merged.whatsapp === '200000000000') merged.whatsapp = fresh.whatsapp
  if (merged.phoneDisplay === '[رقم الحجز]') merged.phoneDisplay = fresh.phoneDisplay
  return merged
})

// Bookings are no longer kept on the site: clear any old demo leads left in this browser.
try {
  localStorage.removeItem('clinic.leads.v1')
} catch {
  /* ignore */
}

export function useContent() {
  return useSyncExternalStore(contentStore.subscribe, contentStore.get)
}
export function whatsappLink(number: string, text: string) {
  const n = number.replace(/\D/g, '')
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : '#booking'
}

import { useSyncExternalStore } from 'react'
import { defaultContent, type SiteContent } from './content'
import { seedLeads } from './demo'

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

export type LeadStatus = 'new' | 'contacted' | 'booked' | 'attended' | 'no_show' | 'lost'
export type LeadSource = 'website' | 'whatsapp' | 'facebook' | 'instagram' | 'google' | 'referral'

export type Lead = {
  id: string
  name: string
  phone: string
  concern: string // treatment id or 'other'
  preferredDay: string
  message: string
  source: LeadSource
  status: LeadStatus
  createdAt: string
  appointment?: string
  notes: string
  demo?: boolean
}

// Merge saved content over defaults so fields added in later versions still exist.
export const contentStore = createStore<SiteContent>('clinic.content.v1', () => structuredClone(defaultContent), (saved, fresh) => ({ ...fresh, ...saved }))
export const leadStore = createStore<Lead[]>('clinic.leads.v1', seedLeads)

export function useContent() {
  return useSyncExternalStore(contentStore.subscribe, contentStore.get)
}
export function useLeads() {
  return useSyncExternalStore(leadStore.subscribe, leadStore.get)
}

export function addLead(lead: Omit<Lead, 'id' | 'createdAt' | 'status' | 'notes'> & Partial<Lead>) {
  const full: Lead = {
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    status: 'new',
    notes: '',
    ...lead,
  }
  leadStore.set((prev) => [full, ...prev])
  return full
}

export function updateLead(id: string, patch: Partial<Lead>) {
  leadStore.set((prev) => prev.map((l) => (l.id === id ? { ...l, ...patch } : l)))
}

export function deleteLead(id: string) {
  leadStore.set((prev) => prev.filter((l) => l.id !== id))
}

export function whatsappLink(number: string, text: string) {
  const n = number.replace(/\D/g, '')
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : '#booking'
}

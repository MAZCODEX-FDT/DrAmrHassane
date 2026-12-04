import type { ReactNode } from 'react'
import { useLang } from '../lib/i18n'

export function useL() {
  const { lang } = useLang()
  return (ar: string, en: string) => (lang === 'ar' ? ar : en)
}


export function Card({ children, className = '', title, action }: { children: ReactNode; className?: string; title?: ReactNode; action?: ReactNode }) {
  return (
    <div className={`rounded-2xl border border-white/[0.07] bg-ink-2/80 p-5 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between gap-3">
          {title && <h3 className="text-[15px] font-semibold text-ivory">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </div>
  )
}


export function PageHeader({ title, subtitle, actions }: { title: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
      <div>
        <h1 className="font-display text-3xl text-ivory">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-mist">{subtitle}</p>}
      </div>
      {actions && <div className="flex flex-wrap gap-2">{actions}</div>}
    </div>
  )
}

export const btn = 'inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-sm text-ivory transition hover:bg-white/[0.08]'
export const btnPrimary = 'inline-flex items-center gap-2 rounded-xl bg-coral px-3.5 py-2 text-sm font-semibold text-ink transition hover:bg-coral-2'
export const input = 'w-full rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-ivory outline-none placeholder:text-mist/50 focus:border-coral/50'

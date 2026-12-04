import type { ReactNode } from 'react'
import { useLang } from '../lib/i18n'
import type { LeadSource, LeadStatus } from '../lib/store'

export function useL() {
  const { lang } = useLang()
  return (ar: string, en: string) => (lang === 'ar' ? ar : en)
}

export const statusMeta: Record<LeadStatus, { ar: string; en: string; cls: string; color: string }> = {
  new: { ar: 'جديد', en: 'New', cls: 'bg-sky-400/10 text-sky-300 border-sky-400/20', color: '#7dd3fc' },
  contacted: { ar: 'تم التواصل', en: 'Contacted', cls: 'bg-violet-400/10 text-violet-300 border-violet-400/20', color: '#c4b5fd' },
  booked: { ar: 'محجوز', en: 'Booked', cls: 'bg-coral/10 text-coral-2 border-coral/25', color: '#D97F6C' },
  attended: { ar: 'حضر', en: 'Attended', cls: 'bg-teal/15 text-teal-2 border-teal/30', color: '#5fd6cf' },
  no_show: { ar: 'لم يحضر', en: 'No-show', cls: 'bg-orange-400/10 text-orange-300 border-orange-400/20', color: '#fdba74' },
  lost: { ar: 'مغلق', en: 'Closed', cls: 'bg-white/5 text-mist border-white/10', color: '#64748b' },
}

export const sourceMeta: Record<LeadSource, { ar: string; en: string; color: string }> = {
  facebook: { ar: 'فيسبوك', en: 'Facebook', color: '#6b8cff' },
  instagram: { ar: 'إنستجرام', en: 'Instagram', color: '#e07aa8' },
  whatsapp: { ar: 'واتساب', en: 'WhatsApp', color: '#4ad08a' },
  google: { ar: 'جوجل', en: 'Google', color: '#f2c14e' },
  website: { ar: 'الموقع', en: 'Website', color: '#5fd6cf' },
  referral: { ar: 'تحويل طبيب', en: 'Referral', color: '#D97F6C' },
}

export const concernLabel: Record<string, { ar: string; en: string }> = {
  laser: { ar: 'ليزر', en: 'Laser' },
  foam: { ar: 'رغوة', en: 'Foam' },
  spider: { ar: 'شعيرات', en: 'Spider veins' },
  diabetic: { ar: 'قدم سكري', en: 'Diabetic foot' },
  arterial: { ar: 'شرايين', en: 'Arteries' },
  other: { ar: 'أخرى', en: 'Other' },
}

export const dayLabel: Record<string, { ar: string; en: string }> = {
  tue: { ar: 'التلات', en: 'Tue' },
  fri: { ar: 'الجمعة', en: 'Fri' },
  sat: { ar: 'السبت', en: 'Sat' },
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

export function Badge({ status }: { status: LeadStatus }) {
  const L = useL()
  const m = statusMeta[status]
  return <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs ${m.cls}`}>{L(m.ar, m.en)}</span>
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

export function fmtDate(iso: string, lang: string, opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) {
  return new Date(iso).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', opts)
}

export const tooltipStyle = {
  contentStyle: { background: '#0f2729', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 12, color: '#F3EDE6', fontSize: 12 },
  labelStyle: { color: '#a9c0be' },
  itemStyle: { color: '#F3EDE6' },
}

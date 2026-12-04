import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useLeads } from '../lib/store'
import { useLang } from '../lib/i18n'
import { Badge, Card, PageHeader, btn, concernLabel, useL } from './shared'

const CLINIC_DAYS = [2, 5, 6] // Tue, Fri, Sat
const HOURS = [17, 18, 19, 20, 21, 22]

export default function Schedule() {
  const L = useL()
  const { lang } = useLang()
  const leads = useLeads()
  const [offset, setOffset] = useState(0)

  const week = useMemo(() => {
    const start = new Date()
    start.setHours(0, 0, 0, 0)
    start.setDate(start.getDate() - ((start.getDay() + 1) % 7) + offset * 7) // week starts Saturday
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(start)
      d.setDate(start.getDate() + i)
      return d
    })
  }, [offset])

  const appts = leads.filter((l) => l.appointment)
  const at = (d: Date, h: number) =>
    appts.filter((l) => {
      const a = new Date(l.appointment!)
      return a.toDateString() === d.toDateString() && a.getHours() === h
    })

  const clinicDays = week.filter((d) => CLINIC_DAYS.includes(d.getDay()))
  const fmt = (d: Date, o: Intl.DateTimeFormatOptions) => d.toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', o)
  const PrevIcon = lang === 'ar' ? ChevronRight : ChevronLeft
  const NextIcon = lang === 'ar' ? ChevronLeft : ChevronRight

  return (
    <div>
      <PageHeader
        title={L('جدول المواعيد', 'Schedule')}
        subtitle={L('أيام العيادة: التلات والجمعة والسبت مساءً.', 'Clinic days: Tuesday, Friday and Saturday evenings.')}
        actions={
          <>
            <button className={btn} onClick={() => setOffset(offset - 1)} aria-label="Previous week">
              <PrevIcon className="h-4 w-4" />
            </button>
            <button className={btn} onClick={() => setOffset(0)}>
              {L('الأسبوع ده', 'This week')}
            </button>
            <button className={btn} onClick={() => setOffset(offset + 1)} aria-label="Next week">
              <NextIcon className="h-4 w-4" />
            </button>
          </>
        }
      />
      <div className="mb-4 text-sm text-mist">
        {fmt(week[0], { day: 'numeric', month: 'long' })} – {fmt(week[6], { day: 'numeric', month: 'long', year: 'numeric' })}
      </div>
      <div className="grid gap-4 lg:grid-cols-3">
        {clinicDays.map((d) => {
          const total = HOURS.reduce((n, h) => n + at(d, h).length, 0)
          const today = d.toDateString() === new Date().toDateString()
          return (
            <Card key={d.toISOString()} className={today ? 'border-coral/30' : ''}>
              <div className="mb-4 flex items-baseline justify-between">
                <div>
                  <div className="font-display text-xl text-ivory">{fmt(d, { weekday: 'long' })}</div>
                  <div className="text-xs text-mist">{fmt(d, { day: 'numeric', month: 'short' })}</div>
                </div>
                <span className="text-xs text-mist">
                  {total}/{HOURS.length * 2} {L('موعد', 'slots')}
                </span>
              </div>
              <div className="space-y-2">
                {HOURS.map((h) => {
                  const list = at(d, h)
                  return (
                    <div key={h} className="flex gap-3">
                      <div className="w-12 shrink-0 pt-2 font-serif text-sm text-mist" dir="ltr">
                        {h > 12 ? h - 12 : h}:00 <span className="text-[10px]">pm</span>
                      </div>
                      <div className="min-h-[44px] flex-1 space-y-1.5 rounded-xl border border-dashed border-white/[0.07] p-1.5">
                        {list.map((l) => (
                          <div key={l.id} className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.04] px-2.5 py-1.5">
                            <div className="min-w-0">
                              <div className="truncate text-sm text-ivory">{l.name}</div>
                              <div className="text-[11px] text-mist">{L(concernLabel[l.concern]?.ar ?? '', concernLabel[l.concern]?.en ?? '')}</div>
                            </div>
                            <Badge status={l.status} />
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}

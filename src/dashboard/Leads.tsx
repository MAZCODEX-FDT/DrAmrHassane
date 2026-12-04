import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Download, MessageCircle, Plus, Search, Trash2, X } from 'lucide-react'
import { addLead, deleteLead, updateLead, useContent, useLeads, whatsappLink, type Lead, type LeadSource, type LeadStatus } from '../lib/store'
import { useLang } from '../lib/i18n'
import { Badge, PageHeader, btn, btnPrimary, concernLabel, dayLabel, fmtDate, input, sourceMeta, statusMeta, useL } from './shared'

const statuses = Object.keys(statusMeta) as LeadStatus[]

export default function Leads() {
  const L = useL()
  const { lang } = useLang()
  const leads = useLeads()
  const content = useContent()
  const [q, setQ] = useState('')
  const [status, setStatus] = useState<LeadStatus | 'all'>('all')
  const [source, setSource] = useState<LeadSource | 'all'>('all')
  const [openId, setOpenId] = useState<string | null>(null)
  const [adding, setAdding] = useState(false)

  const list = useMemo(
    () =>
      leads.filter(
        (l) =>
          (status === 'all' || l.status === status) &&
          (source === 'all' || l.source === source) &&
          (!q || l.name.toLowerCase().includes(q.toLowerCase()) || l.phone.includes(q)),
      ),
    [leads, q, status, source],
  )
  const open = leads.find((l) => l.id === openId) ?? null

  const exportCsv = () => {
    const rows = [['name', 'phone', 'concern', 'preferred_day', 'source', 'status', 'created', 'appointment', 'notes']]
    list.forEach((l) => rows.push([l.name, l.phone, l.concern, l.preferredDay, l.source, l.status, l.createdAt, l.appointment ?? '', l.notes]))
    const csv = '﻿' + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(',')).join('\n')
    const a = document.createElement('a')
    a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    a.download = `clinic-leads-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
  }

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: leads.length }
    leads.forEach((l) => (m[l.status] = (m[l.status] ?? 0) + 1))
    return m
  }, [leads])

  return (
    <div>
      <PageHeader
        title={L('الحجوزات والعملاء', 'Bookings & leads')}
        subtitle={L('كل طلبات الحجز من الموقع والإعلانات وواتساب في مكان واحد.', 'Every booking request from the site, ads and WhatsApp in one place.')}
        actions={
          <>
            <button onClick={exportCsv} className={btn}>
              <Download className="h-4 w-4" /> CSV
            </button>
            <button onClick={() => setAdding(true)} className={btnPrimary}>
              <Plus className="h-4 w-4" /> {L('طلب جديد', 'New lead')}
            </button>
          </>
        }
      />

      <div className="mb-4 flex gap-2 overflow-x-auto pb-1 scrollbar-thin">
        {(['all', ...statuses] as const).map((s) => (
          <button
            key={s}
            onClick={() => setStatus(s)}
            className={`shrink-0 rounded-full border px-3.5 py-1.5 text-xs transition ${status === s ? 'border-coral/40 bg-coral/10 text-coral-2' : 'border-white/10 text-mist hover:text-ivory'}`}
          >
            {s === 'all' ? L('الكل', 'All') : L(statusMeta[s].ar, statusMeta[s].en)} <span className="opacity-60">{counts[s] ?? 0}</span>
          </button>
        ))}
      </div>

      <div className="mb-4 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder={L('بحث بالاسم أو الرقم', 'Search name or phone')} className={`${input} ps-9`} />
        </div>
        <select value={source} onChange={(e) => setSource(e.target.value as LeadSource | 'all')} className={`${input} sm:w-48`}>
          <option value="all" className="bg-ink">{L('كل المصادر', 'All sources')}</option>
          {(Object.keys(sourceMeta) as LeadSource[]).map((s) => (
            <option key={s} value={s} className="bg-ink">
              {L(sourceMeta[s].ar, sourceMeta[s].en)}
            </option>
          ))}
        </select>
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-ink-2/80">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full min-w-[760px] text-sm">
            <thead>
              <tr className="border-b border-white/5 text-start text-xs text-mist">
                {[L('الاسم', 'Name'), L('الموبايل', 'Phone'), L('بخصوص', 'Concern'), L('المصدر', 'Source'), L('اليوم', 'Day'), L('التاريخ', 'Received'), L('الحالة', 'Status')].map((h) => (
                  <th key={h} className="px-4 py-3 text-start font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {list.map((l) => (
                <tr key={l.id} onClick={() => setOpenId(l.id)} className="cursor-pointer border-b border-white/[0.04] transition hover:bg-white/[0.03]">
                  <td className="px-4 py-3 text-ivory">
                    {l.name}
                    {l.demo && <span className="ms-2 rounded bg-white/5 px-1.5 text-[10px] text-mist">demo</span>}
                  </td>
                  <td className="px-4 py-3 text-mist" dir="ltr">
                    {l.phone}
                  </td>
                  <td className="px-4 py-3 text-mist">{L(concernLabel[l.concern]?.ar ?? l.concern, concernLabel[l.concern]?.en ?? l.concern)}</td>
                  <td className="px-4 py-3">
                    <span className="flex items-center gap-2 text-mist">
                      <span className="h-1.5 w-1.5 rounded-full" style={{ background: sourceMeta[l.source].color }} />
                      {L(sourceMeta[l.source].ar, sourceMeta[l.source].en)}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-mist">{L(dayLabel[l.preferredDay]?.ar ?? '', dayLabel[l.preferredDay]?.en ?? '')}</td>
                  <td className="px-4 py-3 text-mist">{fmtDate(l.createdAt, lang)}</td>
                  <td className="px-4 py-3">
                    <Badge status={l.status} />
                  </td>
                </tr>
              ))}
              {!list.length && (
                <tr>
                  <td colSpan={7} className="py-12 text-center text-mist">
                    {L('مفيش نتائج', 'No results')}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <AnimatePresence>
        {open && <LeadDrawer lead={open} whatsapp={content.whatsapp} onClose={() => setOpenId(null)} />}
        {adding && <AddLead onClose={() => setAdding(false)} />}
      </AnimatePresence>
    </div>
  )
}

function Drawer({ children, onClose }: { children: React.ReactNode; onClose: () => void }) {
  const { lang } = useLang()
  const x = lang === 'ar' ? '-100%' : '100%'
  return (
    <div className="fixed inset-0 z-50">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        initial={{ x }}
        animate={{ x: 0 }}
        exit={{ x }}
        transition={{ type: 'spring', stiffness: 320, damping: 34 }}
        className="absolute inset-y-0 end-0 flex w-full max-w-md flex-col overflow-y-auto border-s border-white/10 bg-ink-2 p-6"
      >
        <button onClick={onClose} className="mb-2 self-end rounded-lg p-2 text-mist hover:bg-white/5" aria-label="Close">
          <X className="h-5 w-5" />
        </button>
        {children}
      </motion.div>
    </div>
  )
}

function LeadDrawer({ lead, whatsapp, onClose }: { lead: Lead; whatsapp: string; onClose: () => void }) {
  const L = useL()
  const { lang } = useLang()
  const phoneDigits = lead.phone.replace(/\D/g, '')
  const waTo = phoneDigits.length >= 10 ? (phoneDigits.startsWith('0') ? '2' + phoneDigits : phoneDigits) : ''
  return (
    <Drawer onClose={onClose}>
      <h2 className="font-display text-2xl text-ivory">{lead.name}</h2>
      <div className="mt-1 text-sm text-mist" dir="ltr">
        {lead.phone}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-3 text-sm">
        {[
          [L('بخصوص', 'Concern'), L(concernLabel[lead.concern]?.ar ?? '', concernLabel[lead.concern]?.en ?? '')],
          [L('المصدر', 'Source'), L(sourceMeta[lead.source].ar, sourceMeta[lead.source].en)],
          [L('اليوم المفضل', 'Preferred day'), L(dayLabel[lead.preferredDay]?.ar ?? '', dayLabel[lead.preferredDay]?.en ?? '')],
          [L('وصل', 'Received'), fmtDate(lead.createdAt, lang, { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' })],
        ].map(([k, v]) => (
          <div key={k} className="rounded-xl border border-white/5 bg-white/[0.02] p-3">
            <div className="text-xs text-mist">{k}</div>
            <div className="mt-1 text-ivory">{v}</div>
          </div>
        ))}
      </div>
      {lead.message && <p className="mt-4 rounded-xl border border-white/5 bg-white/[0.02] p-3 text-sm text-ivory/90">{lead.message}</p>}

      <div className="mt-6">
        <div className="mb-2 text-xs text-mist">{L('الحالة', 'Status')}</div>
        <div className="flex flex-wrap gap-2">
          {statuses.map((s) => (
            <button
              key={s}
              onClick={() => updateLead(lead.id, { status: s })}
              className={`rounded-full border px-3 py-1.5 text-xs transition ${lead.status === s ? statusMeta[s].cls : 'border-white/10 text-mist hover:text-ivory'}`}
            >
              {L(statusMeta[s].ar, statusMeta[s].en)}
            </button>
          ))}
        </div>
      </div>

      <label className="mt-6 grid gap-2">
        <span className="text-xs text-mist">{L('ميعاد الكشف', 'Appointment')}</span>
        <input
          type="datetime-local"
          className={input}
          value={lead.appointment ? toLocalInput(lead.appointment) : ''}
          onChange={(e) => updateLead(lead.id, { appointment: e.target.value ? new Date(e.target.value).toISOString() : undefined, status: e.target.value && lead.status === 'new' ? 'booked' : lead.status })}
        />
      </label>

      <label className="mt-4 grid gap-2">
        <span className="text-xs text-mist">{L('ملاحظات داخلية', 'Internal notes')}</span>
        <textarea rows={4} className={input} value={lead.notes} onChange={(e) => updateLead(lead.id, { notes: e.target.value })} />
      </label>

      <div className="mt-6 flex gap-2">
        {waTo && (
          <a
            href={whatsappLink(waTo, L(`أهلاً ${lead.name}، معاك عيادة د. عمرو حسان بخصوص طلب الحجز.`, `Hello ${lead.name}, this is Dr. Amr Hassane's clinic about your booking request.`))}
            target="_blank"
            rel="noopener"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#25d366]/15 px-3 py-2.5 text-sm text-[#7ee2a2]"
          >
            <MessageCircle className="h-4 w-4" /> {L('رد على واتساب', 'Reply on WhatsApp')}
          </a>
        )}
        <button
          onClick={() => {
            deleteLead(lead.id)
            onClose()
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-red-400/20 px-3 py-2.5 text-sm text-red-300 hover:bg-red-400/10"
        >
          <Trash2 className="h-4 w-4" /> {L('حذف', 'Delete')}
        </button>
      </div>
      {!whatsapp && <p className="mt-3 text-xs text-mist/60">{L('رقم واتساب العيادة لسه مش متسجل في الإعدادات.', "The clinic's WhatsApp number isn't set in Settings yet.")}</p>}
    </Drawer>
  )
}

function toLocalInput(iso: string) {
  const d = new Date(iso)
  const p = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`
}

function AddLead({ onClose }: { onClose: () => void }) {
  const L = useL()
  const [f, setF] = useState({ name: '', phone: '', concern: 'laser', preferredDay: 'tue', source: 'whatsapp' as LeadSource, message: '' })
  return (
    <Drawer onClose={onClose}>
      <h2 className="font-display text-2xl text-ivory">{L('إضافة طلب', 'Add a lead')}</h2>
      <p className="mt-1 text-sm text-mist">{L('لطلبات واتساب أو التليفون أو التحويلات.', 'For WhatsApp, phone or referral requests.')}</p>
      <form
        className="mt-6 grid gap-4"
        onSubmit={(e) => {
          e.preventDefault()
          if (!f.name || !f.phone) return
          addLead(f)
          onClose()
        }}
      >
        <input required placeholder={L('الاسم', 'Name')} className={input} value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
        <input required placeholder={L('الموبايل', 'Phone')} dir="ltr" className={input} value={f.phone} onChange={(e) => setF({ ...f, phone: e.target.value })} />
        <select className={input} value={f.concern} onChange={(e) => setF({ ...f, concern: e.target.value })}>
          {Object.entries(concernLabel).map(([k, v]) => (
            <option key={k} value={k} className="bg-ink">
              {L(v.ar, v.en)}
            </option>
          ))}
        </select>
        <select className={input} value={f.source} onChange={(e) => setF({ ...f, source: e.target.value as LeadSource })}>
          {(Object.keys(sourceMeta) as LeadSource[]).map((s) => (
            <option key={s} value={s} className="bg-ink">
              {L(sourceMeta[s].ar, sourceMeta[s].en)}
            </option>
          ))}
        </select>
        <select className={input} value={f.preferredDay} onChange={(e) => setF({ ...f, preferredDay: e.target.value })}>
          {Object.entries(dayLabel).map(([k, v]) => (
            <option key={k} value={k} className="bg-ink">
              {L(v.ar, v.en)}
            </option>
          ))}
        </select>
        <textarea rows={3} placeholder={L('ملاحظة', 'Note')} className={input} value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
        <button className={`${btnPrimary} justify-center py-2.5`}>{L('حفظ', 'Save')}</button>
      </form>
    </Drawer>
  )
}

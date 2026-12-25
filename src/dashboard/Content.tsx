import { useEffect, useState } from 'react'
import { Eye, EyeOff, Plus, RotateCcw, Save, Trash2, Check } from 'lucide-react'
import { contentStore, useContent } from '../lib/store'
import type { Bi, SiteContent } from '../lib/content'
import { socialNetworks } from '../landing/social'
import { Card, PageHeader, btn, btnPrimary, input, useL } from './shared'

function BiField({ label, value, onChange, area }: { label: string; value: Bi; onChange: (v: Bi) => void; area?: boolean }) {
  const El = area ? 'textarea' : 'input'
  return (
    <div className="grid gap-2">
      <span className="text-xs text-mist">{label}</span>
      <div className="grid gap-2 md:grid-cols-2">
        <El dir="rtl" rows={3} className={input} value={value.ar} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onChange({ ...value, ar: e.target.value })} placeholder="العربية" />
        <El dir="ltr" rows={3} className={input} value={value.en} onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onChange({ ...value, en: e.target.value })} placeholder="English" />
      </div>
    </div>
  )
}

export default function ContentPage() {
  const L = useL()
  const saved = useContent()
  const [draft, setDraft] = useState<SiteContent>(saved)
  const [flash, setFlash] = useState(false)
  useEffect(() => setDraft(saved), [saved])
  const dirty = JSON.stringify(draft) !== JSON.stringify(saved)
  const up = (patch: Partial<SiteContent>) => setDraft({ ...draft, ...patch })

  const save = () => {
    contentStore.set(draft)
    setFlash(true)
    setTimeout(() => setFlash(false), 1800)
  }

  const placeholders = JSON.stringify(draft).match(/\[[^\]]+\]/g)?.length ?? 0

  return (
    <div>
      <PageHeader
        title={L('محتوى الموقع', 'Site content')}
        subtitle={L('عدّل النصوص بالعربي والإنجليزي، والتغيير يظهر في الموقع فوراً بعد الحفظ.', 'Edit Arabic and English copy. Changes appear on the site as soon as you save.')}
        actions={
          <>
            <button className={btn} onClick={() => contentStore.reset()}>
              <RotateCcw className="h-4 w-4" /> {L('الافتراضي', 'Defaults')}
            </button>
            <button className={`${btnPrimary} ${dirty ? '' : 'opacity-50'}`} disabled={!dirty} onClick={save}>
              {flash ? <Check className="h-4 w-4" /> : <Save className="h-4 w-4" />} {flash ? L('اتحفظ', 'Saved') : L('حفظ', 'Save')}
            </button>
          </>
        }
      />

      {placeholders > 0 && (
        <div className="mb-4 rounded-xl border border-orange-400/20 bg-orange-400/[0.06] px-4 py-3 text-sm text-orange-200">
          {L(`فيه ${placeholders} خانة لسه placeholder بين [أقواس] مستنية تأكيد الدكتور.`, `${placeholders} fields still hold [bracketed] placeholders waiting for the doctor's confirmation.`)}
        </div>
      )}

      <div className="grid gap-4">
        <Card title={L('بيانات الحجز', 'Booking details')}>
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-2">
              <span className="text-xs text-mist">{L('رقم واتساب (بكود الدولة، من غير +)', 'WhatsApp number (country code, no +)')}</span>
              <input dir="ltr" className={input} placeholder="2010xxxxxxxx" value={draft.whatsapp} onChange={(e) => up({ whatsapp: e.target.value.replace(/[^\d]/g, '') })} />
            </label>
            <label className="grid gap-2">
              <span className="text-xs text-mist">{L('الرقم زي ما يظهر في الموقع', 'Phone as displayed')}</span>
              <input dir="ltr" className={input} value={draft.phoneDisplay} onChange={(e) => up({ phoneDisplay: e.target.value })} />
            </label>
          </div>
          <div className="mt-4 grid gap-4">
            <BiField label={L('العنوان', 'Address')} value={draft.address} onChange={(v) => up({ address: v })} />
            <BiField label={L('المواعيد', 'Hours')} value={draft.hours} onChange={(v) => up({ hours: v })} />
          </div>
        </Card>

        <Card title={L('لينكات السوشيال ميديا', 'Social media links')}>
          <div className="grid gap-4 md:grid-cols-2">
            {socialNetworks.map((n) => (
              <label key={n.id} className="grid gap-2">
                <span className="text-xs text-mist">{n.label}</span>
                <input dir="ltr" type="url" className={input} placeholder="https://" value={draft.social[n.id]} onChange={(e) => up({ social: { ...draft.social, [n.id]: e.target.value.trim() } })} />
              </label>
            ))}
          </div>
        </Card>

        <Card
          title={L('شريط الإعلان', 'Announcement bar')}
          action={
            <button className={btn} onClick={() => up({ showAnnouncement: !draft.showAnnouncement })}>
              {draft.showAnnouncement ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
              {draft.showAnnouncement ? L('ظاهر', 'Visible') : L('مخفي', 'Hidden')}
            </button>
          }
        >
          <BiField label={L('النص', 'Text')} value={draft.announcement} onChange={(v) => up({ announcement: v })} />
        </Card>

        <Card title={L('الواجهة', 'Hero')}>
          <div className="grid gap-4">
            <BiField label={L('السطر الصغير', 'Eyebrow')} value={draft.hero.eyebrow} onChange={(v) => up({ hero: { ...draft.hero, eyebrow: v } })} />
            <BiField label={L('العنوان', 'Headline')} value={draft.hero.title} onChange={(v) => up({ hero: { ...draft.hero, title: v } })} />
            {draft.hero.rotating.map((r, i) => (
              <BiField
                key={i}
                label={`${L('جملة متغيرة', 'Rotating line')} ${i + 1}`}
                value={r}
                onChange={(v) => up({ hero: { ...draft.hero, rotating: draft.hero.rotating.map((x, j) => (j === i ? v : x)) } })}
              />
            ))}
            <BiField area label={L('الوصف', 'Subtitle')} value={draft.hero.subtitle} onChange={(v) => up({ hero: { ...draft.hero, subtitle: v } })} />
            <BiField label={L('زرار الحجز', 'Booking button')} value={draft.hero.cta} onChange={(v) => up({ hero: { ...draft.hero, cta: v } })} />
          </div>
        </Card>

        <Card title={L('الأرقام تحت الواجهة', 'Hero figures')}>
          <div className="grid gap-4">
            {draft.stats.map((s, i) => (
              <div key={s.id} className="grid gap-2 rounded-xl border border-white/5 p-3 md:grid-cols-[100px_1fr]">
                <input
                  type="number"
                  className={input}
                  value={s.value}
                  onChange={(e) => up({ stats: draft.stats.map((x, j) => (j === i ? { ...x, value: Number(e.target.value) } : x)) })}
                />
                <BiField label={L('الوصف', 'Label')} value={s.label} onChange={(v) => up({ stats: draft.stats.map((x, j) => (j === i ? { ...x, label: v } : x)) })} />
              </div>
            ))}
          </div>
        </Card>

        <Card title={L('الدكتور', 'The doctor')}>
          <div className="grid gap-4">
            <BiField label={L('الاسم', 'Name')} value={draft.doctorName} onChange={(v) => up({ doctorName: v })} />
            <BiField label={L('اللقب', 'Title')} value={draft.doctorTitle} onChange={(v) => up({ doctorTitle: v })} />
            <BiField area label={L('نبذة', 'Bio')} value={draft.doctorBio} onChange={(v) => up({ doctorBio: v })} />
          </div>
        </Card>

        <Card title={L('عن الدكتور', 'About the doctor')}>
          <div className="grid gap-4">
            <BiField area label={L('الجملة الافتتاحية', 'Lead statement')} value={draft.about.lead} onChange={(v) => up({ about: { ...draft.about, lead: v } })} />
            <BiField area label={L('الاقتباس', 'Quote')} value={draft.about.quote} onChange={(v) => up({ about: { ...draft.about, quote: v } })} />
            <BiField label={L('اللغات', 'Languages')} value={draft.about.languages} onChange={(v) => up({ about: { ...draft.about, languages: v } })} />
            {draft.about.credentials.map((cr, i) => {
              const set = (patch: Partial<typeof cr>) => up({ about: { ...draft.about, credentials: draft.about.credentials.map((x, j) => (j === i ? { ...x, ...patch } : x)) } })
              return (
                <div key={cr.id} className="grid gap-3 rounded-xl border border-white/10 p-4">
                  <BiField label={`${L('مؤهل', 'Credential')} ${i + 1}`} value={cr.title} onChange={(v) => set({ title: v })} />
                  <BiField label={L('التفاصيل', 'Detail')} value={cr.detail} onChange={(v) => set({ detail: v })} />
                </div>
              )
            })}
            {draft.about.timeline.map((m, i) => {
              const set = (patch: Partial<typeof m>) => up({ about: { ...draft.about, timeline: draft.about.timeline.map((x, j) => (j === i ? { ...x, ...patch } : x)) } })
              return (
                <div key={m.id} className="grid gap-3 rounded-xl border border-white/10 p-4">
                  <label className="grid gap-2">
                    <span className="text-xs text-mist">{L('السنة', 'Year')}</span>
                    <input dir="ltr" className={input} value={m.year} onChange={(e) => set({ year: e.target.value })} />
                  </label>
                  <BiField label={`${L('محطة', 'Milestone')} ${i + 1}`} value={m.title} onChange={(v) => set({ title: v })} />
                  <BiField label={L('التفاصيل', 'Detail')} value={m.detail} onChange={(v) => set({ detail: v })} />
                </div>
              )
            })}
          </div>
        </Card>

        <Card title={L('العلاجات', 'Treatments')}>
          <div className="grid gap-4">
            {draft.treatments.map((tr, i) => {
              const set = (patch: Partial<typeof tr>) => up({ treatments: draft.treatments.map((x, j) => (j === i ? { ...x, ...patch } : x)) })
              return (
                <div key={tr.id} className={`grid gap-3 rounded-xl border p-4 ${tr.visible ? 'border-white/10' : 'border-white/5 opacity-60'}`}>
                  <div className="flex items-center justify-between">
                    <span className="font-latin text-sm text-accent">0{i + 1}</span>
                    <button className={btn} onClick={() => set({ visible: !tr.visible })}>
                      {tr.visible ? <Eye className="h-4 w-4" /> : <EyeOff className="h-4 w-4" />}
                      {tr.visible ? L('ظاهر', 'Visible') : L('مخفي', 'Hidden')}
                    </button>
                  </div>
                  <BiField label={L('الاسم', 'Title')} value={tr.title} onChange={(v) => set({ title: v })} />
                  <BiField label={L('الوسم', 'Tag')} value={tr.tag} onChange={(v) => set({ tag: v })} />
                  <BiField area label={L('الوصف', 'Description')} value={tr.body} onChange={(v) => set({ body: v })} />
                </div>
              )
            })}
          </div>
        </Card>

        <Card
          title={L('الأسئلة الشائعة', 'FAQ')}
          action={
            <button className={btn} onClick={() => up({ faq: [...draft.faq, { id: crypto.randomUUID(), q: { ar: '', en: '' }, a: { ar: '', en: '' } }] })}>
              <Plus className="h-4 w-4" /> {L('سؤال', 'Question')}
            </button>
          }
        >
          <div className="grid gap-4">
            {draft.faq.map((f, i) => (
              <div key={f.id} className="grid gap-3 rounded-xl border border-white/10 p-4">
                <div className="flex justify-end">
                  <button className="rounded-lg p-1.5 text-red-300 hover:bg-red-400/10" onClick={() => up({ faq: draft.faq.filter((_, j) => j !== i) })} aria-label="Delete">
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <BiField label={L('السؤال', 'Question')} value={f.q} onChange={(v) => up({ faq: draft.faq.map((x, j) => (j === i ? { ...x, q: v } : x)) })} />
                <BiField area label={L('الإجابة', 'Answer')} value={f.a} onChange={(v) => up({ faq: draft.faq.map((x, j) => (j === i ? { ...x, a: v } : x)) })} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}

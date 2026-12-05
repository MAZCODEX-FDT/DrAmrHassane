import { useState } from 'react'
import { CheckCircle2, MessageCircle, Lock } from 'lucide-react'
import { Eyebrow, H2 } from './Sections'
import { useLang } from '../lib/i18n'
import { useContent, whatsappLink } from '../lib/store'
import { trackLead } from '../lib/analytics'

export default function Booking() {
  const { t, lang } = useLang()
  const c = useContent()
  const ar = lang === 'ar'
  const [sent, setSent] = useState(false)
  const [noNumber, setNoNumber] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', concern: 'laser', preferredDay: 'tue', message: '' })
  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value })

  const days = [
    ['tue', ar ? 'التلات' : 'Tuesday'],
    ['fri', ar ? 'الجمعة' : 'Friday'],
    ['sat', ar ? 'السبت' : 'Saturday'],
  ]

  // The form goes straight to the clinic's WhatsApp as a ready-to-send message.
  // Nothing is stored on the site or in the dashboard.
  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || form.phone.replace(/\D/g, '').length < 8) return
    if (!c.whatsapp) {
      setNoNumber(true)
      return
    }
    const concern = c.treatments.find((x) => x.id === form.concern)
    const concernLabel = concern ? t(concern.title) : ar ? 'حاجة تانية' : 'Other'
    const day = days.find((d) => d[0] === form.preferredDay)?.[1] ?? ''
    const lines = ar
      ? [
          'طلب حجز استشارة من الموقع',
          `الاسم: ${form.name.trim()}`,
          `الموبايل: ${form.phone.trim()}`,
          `بخصوص: ${concernLabel}`,
          `اليوم المناسب: ${day}`,
          form.message.trim() ? `ملاحظة: ${form.message.trim()}` : '',
        ]
      : [
          'Consultation request from the website',
          `Name: ${form.name.trim()}`,
          `Mobile: ${form.phone.trim()}`,
          `Concern: ${concernLabel}`,
          `Preferred day: ${day}`,
          form.message.trim() ? `Note: ${form.message.trim()}` : '',
        ]
    const url = whatsappLink(c.whatsapp, lines.filter(Boolean).join('\n'))
    const win = window.open(url, '_blank', 'noopener')
    if (!win) window.location.href = url
    trackLead('booking_form')
    setSent(true)
  }

  const field =
    'w-full rounded-2xl border border-fg/10 bg-fg/[0.03] px-4 py-3.5 text-ivory placeholder:text-mist/50 outline-none transition focus:border-coral/60 focus:bg-fg/[0.05]'

  return (
    <section id="booking" className="relative mx-auto max-w-6xl px-5 py-24 md:px-8 md:py-32">
      <div className="absolute inset-x-10 top-20 -z-10 h-80 rounded-full bg-coral/10 blur-[120px]" />
      <div className="grid gap-12 md:grid-cols-[1fr_1.1fr]">
        <div>
          <Eyebrow>{ar ? 'الحجز' : 'Booking'}</Eyebrow>
          <H2>{ar ? 'استشارتك الخاصة تبدأ برسالة' : 'Your private consultation starts with a message'}</H2>
          <p className="mt-5 text-lg leading-8 text-mist">
            {ar
              ? 'املا بياناتك وهتتبعت للعيادة على واتساب في رسالة جاهزة، وفريقنا يأكد معاك الميعاد.'
              : 'Fill in your details and they go to the clinic on WhatsApp as a ready message. Our team will confirm your appointment.'}
          </p>
          <a
            href={whatsappLink(c.whatsapp, ar ? 'أهلاً، عايز/ة أحجز استشارة' : 'Hello, I would like to book a consultation')}
            target={c.whatsapp ? '_blank' : undefined}
            rel="noopener"
            className="mt-8 inline-flex items-center gap-3 rounded-full border border-[#25d366]/40 bg-[#25d366]/10 px-6 py-3.5 font-semibold text-[#7ee2a2] transition hover:bg-[#25d366]/20"
          >
            <MessageCircle className="h-5 w-5" />
            {ar ? 'واتساب مباشر' : 'WhatsApp us'}
            {!c.whatsapp && <span className="text-xs font-normal text-mist">{ar ? '[الرقم]' : '[number]'}</span>}
          </a>
          <div className="mt-10 flex items-center gap-3 text-sm text-mist">
            <Lock className="h-4 w-4 text-coral" />
            {ar ? 'بياناتك سرية ومش بتتشارك مع أي جهة.' : 'Your details are confidential and never shared.'}
          </div>
        </div>

        <div className="glass rounded-[32px] p-6 md:p-10">
          {sent ? (
            <div className="flex min-h-[420px] flex-col items-center justify-center text-center">
              <CheckCircle2 className="h-14 w-14 text-teal-2" />
              <h3 className="mt-6 font-display text-3xl text-ivory">{ar ? 'كمّل على واتساب' : 'Continue on WhatsApp'}</h3>
              <p className="mt-3 max-w-sm text-mist">{ar ? 'فتحنا واتساب ورسالتك جاهزة، دوس إرسال علشان توصل للعيادة ونأكد معاك الميعاد.' : 'WhatsApp is open with your message ready. Tap send so it reaches the clinic and we can confirm your appointment.'}</p>
              <button onClick={() => { setSent(false); setForm({ ...form, name: '', phone: '', message: '' }) }} className="mt-8 text-sm text-coral underline-offset-4 hover:underline">
                {ar ? 'طلب جديد' : 'New request'}
              </button>
            </div>
          ) : (
            <form onSubmit={submit} className="grid gap-4">
              <label className="grid gap-2">
                <span className="text-sm text-mist">{ar ? 'الاسم' : 'Full name'}</span>
                <input required value={form.name} onChange={set('name')} className={field} autoComplete="name" />
              </label>
              <label className="grid gap-2">
                <span className="text-sm text-mist">{ar ? 'رقم الموبايل (واتساب)' : 'Mobile (WhatsApp)'}</span>
                <input required value={form.phone} onChange={set('phone')} className={field} inputMode="tel" dir="ltr" placeholder="01x xxxx xxxx" autoComplete="tel" />
              </label>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="grid gap-2">
                  <span className="text-sm text-mist">{ar ? 'بخصوص' : 'Concern'}</span>
                  <select value={form.concern} onChange={set('concern')} className={field}>
                    {c.treatments.map((x) => (
                      <option key={x.id} value={x.id} className="bg-ink">
                        {t(x.title)}
                      </option>
                    ))}
                    <option value="other" className="bg-ink">{ar ? 'حاجة تانية' : 'Other'}</option>
                  </select>
                </label>
                <div className="grid gap-2">
                  <span className="text-sm text-mist">{ar ? 'اليوم المناسب' : 'Preferred day'}</span>
                  <div className="grid grid-cols-3 gap-2">
                    {days.map(([id, label]) => (
                      <button
                        type="button"
                        key={id}
                        onClick={() => setForm({ ...form, preferredDay: id })}
                        className={`rounded-2xl border px-2 py-3.5 text-sm transition ${
                          form.preferredDay === id ? 'border-coral bg-coral/15 text-coral-2' : 'border-fg/10 text-ivory/80 hover:border-fg/25'
                        }`}
                      >
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <label className="grid gap-2">
                <span className="text-sm text-mist">{ar ? 'ملاحظة (اختياري)' : 'Note (optional)'}</span>
                <textarea value={form.message} onChange={set('message')} rows={3} className={field} />
              </label>
              {noNumber && (
                <p className="rounded-2xl border border-coral/30 bg-coral/10 px-4 py-3 text-sm text-coral-2">
                  {ar ? 'رقم واتساب العيادة لسه متضافش. جرّب تاني قريب.' : 'The clinic WhatsApp number has not been added yet. Please try again soon.'}
                </p>
              )}
              <button type="submit" className="mt-2 rounded-full bg-[linear-gradient(110deg,#c4644f,#f7d9cf_45%,#D97F6C)] px-6 py-4 font-bold text-ink shadow-[0_14px_40px_-12px_rgba(217,127,108,0.7)] transition hover:brightness-105">
                {t(c.hero.cta)}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

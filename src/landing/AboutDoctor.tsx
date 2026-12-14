import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { Award, BadgeCheck, Building2, CalendarDays, GraduationCap, Languages, MapPin, Quote, ScrollText } from 'lucide-react'
import SpotlightCard from '../components/reactbits/SpotlightCard'
import { Monogram } from './Chrome'
import { Eyebrow } from './Sections'
import { gsap } from '../lib/smooth'
import { useLang } from '../lib/i18n'
import { useContent } from '../lib/store'

const PORTRAIT_SRC = `${import.meta.env.BASE_URL}doctor-portrait.webp`
const credIcons = [Award, GraduationCap, ScrollText, BadgeCheck]
const spot = { '--spotlight-card-surface': 'rgb(255 255 255 / 0.035)', '--spotlight-card-border': 'rgb(255 255 255 / 0.08)' } as React.CSSProperties

export default function AboutDoctor() {
  const { t, lang } = useLang()
  const ar = lang === 'ar'
  const c = useContent()
  const a = c.about
  const root = useRef<HTMLElement>(null)
  const [photo, setPhoto] = useState(true)

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>('.ab-reveal').forEach((el) => {
        gsap.fromTo(el, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 1.1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } })
      })
      // the lead sentence lights up word by word as you scroll (whole words: safe for Arabic)
      gsap.fromTo(
        '.ab-word',
        { opacity: 0.18 },
        { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '.ab-lead', start: 'top 80%', end: 'bottom 45%', scrub: true } },
      )
      gsap.fromTo('.ab-line', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.ab-timeline', start: 'top 75%', end: 'bottom 60%', scrub: true } })
      gsap.utils.toArray<HTMLElement>('.ab-dot').forEach((el) => {
        gsap.fromTo(el, { scale: 0.4, backgroundColor: '#163a3d' }, { scale: 1, backgroundColor: '#D97F6C', duration: 0.5, scrollTrigger: { trigger: el, start: 'top 70%', toggleActions: 'play none none reverse' } })
      })
      gsap.fromTo('.ab-portrait', { clipPath: 'inset(10% 10% 10% 10% round 36px)' }, {
        clipPath: 'inset(0% 0% 0% 0% round 36px)',
        ease: 'none',
        scrollTrigger: { trigger: '.ab-portrait', start: 'top 90%', end: 'top 40%', scrub: true },
      })
    },
    { scope: root, dependencies: [lang] },
  )

  const facts = [
    { icon: Building2, label: ar ? 'العيادة' : 'Clinic', value: ar ? 'بوتيك كلينكس · ايتيرنا هيلث كير سيتي' : 'Boutique Clinics · Eterna Healthcare City' },
    { icon: MapPin, label: ar ? 'المكان' : 'Location', value: ar ? 'شارع التسعين، ميفيدا، التجمع الخامس' : '90 Avenue, Mivida, 5th Settlement, New Cairo' },
    { icon: CalendarDays, label: ar ? 'المواعيد' : 'Hours', value: t(c.hours) },
    { icon: Languages, label: ar ? 'اللغات' : 'Languages', value: t(a.languages) },
  ]

  return (
    <section id="doctor" ref={root} className="theme-dark surface-teal relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgb(255_255_255/.6)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.6)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(180deg,#000,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-5 py-24 md:px-8 md:py-32">
        {/* -------- heading -------- */}
        <div className="ab-reveal mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{ar ? 'عن الدكتور' : 'About the doctor'}</Eyebrow>
            <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1.05] text-ivory">{t(c.doctorName)}</h2>
            <div className="mt-3 text-[15px] text-coral-2">{t(c.doctorTitle)}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            {c.stats.slice(0, 3).map((s) => (
              <div key={s.id} className="rounded-2xl border border-fg/10 bg-fg/[0.04] px-4 py-3">
                <div className="font-serif text-3xl text-ivory">
                  {s.value}
                  <span className="text-coral">{t(s.suffix)}</span>
                </div>
                <div className="max-w-[9rem] text-[11.5px] leading-4 text-mist">{t(s.label)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* -------- portrait column -------- */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="ab-portrait relative aspect-[4/5] overflow-hidden rounded-[36px] bg-[linear-gradient(160deg,#F3EDE6_0%,#e6d8cb_60%,#d9c3b2_100%)]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(18,184,176,0.35),transparent_55%)]" />
              <Monogram className="absolute -end-10 -top-6 h-64 w-auto opacity-[0.12]" color="#195A5F" />
              {photo ? (
                <img src={PORTRAIT_SRC} alt={t(c.doctorName)} onError={() => setPhoto(false)} className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto object-contain object-bottom" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
                  <Monogram className="h-24 w-24" color="#195A5F" />
                  <span className="rounded-full border border-dashed border-[#195A5F]/40 px-4 py-1.5 text-xs text-[#195A5F]">
                    {ar ? '[صورة الدكتور بعد جلسة التصوير]' : '[Doctor portrait after the photo shoot]'}
                  </span>
                </div>
              )}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#0f3e42]/85 p-4 text-[#F3EDE6] backdrop-blur-md">
                <Quote className="mb-2 h-5 w-5 text-[#D97F6C]" />
                <p className="font-display text-lg leading-snug">{t(a.quote)}</p>
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-fg/10 bg-fg/[0.03] p-4">
                  <dt className="flex items-center gap-2 text-[11.5px] uppercase tracking-wider text-mist">
                    <f.icon className="h-3.5 w-3.5 text-coral" />
                    {f.label}
                  </dt>
                  <dd className="mt-1.5 text-[14px] leading-5 text-ivory">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          {/* -------- story column -------- */}
          <div>
            <p className="ab-lead font-display text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.45] text-ivory">
              {t(a.lead)
                .split(' ')
                .map((w, i) => (
                  <span key={i} className="ab-word">
                    {w}{' '}
                  </span>
                ))}
            </p>
            <p className="ab-reveal mt-8 max-w-2xl text-[17px] leading-8 text-mist">{t(c.doctorBio)}</p>

            {/* credentials */}
            <h3 className="ab-reveal mt-16 text-[13px] uppercase tracking-[0.18em] text-coral">{ar ? 'المؤهلات والعضويات' : 'Credentials & memberships'}</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {a.credentials.map((cr, i) => {
                const Icon = credIcons[i % credIcons.length]
                return (
                  <SpotlightCard key={cr.id} spotlightColor="rgba(18,184,176,0.22)" className="ab-reveal rounded-[22px] p-5" style={spot}>
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(140deg,#12B8B0,#195A5F)] text-white shadow-[0_10px_24px_-10px_rgba(18,184,176,0.7)]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <div>
                        <div className="font-semibold leading-snug text-ivory">{t(cr.title)}</div>
                        <div className="mt-1 text-[13px] text-mist">{t(cr.detail)}</div>
                      </div>
                    </div>
                  </SpotlightCard>
                )
              })}
            </div>

            {/* philosophy */}
            <h3 className="ab-reveal mt-16 text-[13px] uppercase tracking-[0.18em] text-coral">{ar ? 'طريقته في العلاج' : 'How he practises'}</h3>
            <div className="mt-5 grid gap-px overflow-hidden rounded-[26px] border border-fg/10 bg-fg/10 md:grid-cols-3">
              {a.pillars.map((p, i) => (
                <div key={p.id} className="ab-reveal bg-[#0d3437] p-6">
                  <div className="font-serif text-5xl text-coral/80">0{i + 1}</div>
                  <div className="mt-4 text-lg font-semibold text-ivory">{t(p.title)}</div>
                  <p className="mt-2 text-[14.5px] leading-7 text-mist">{t(p.body)}</p>
                </div>
              ))}
            </div>

            {/* expertise */}
            <h3 className="ab-reveal mt-16 text-[13px] uppercase tracking-[0.18em] text-coral">{ar ? 'مجالات الخبرة' : 'Areas of expertise'}</h3>
            <div className="ab-reveal mt-5 flex flex-wrap gap-2.5">
              {a.expertise.map((e) => (
                <span key={e.en} className="rounded-full border border-fg/15 bg-fg/[0.04] px-4 py-2 text-[14px] text-ivory/90 transition hover:border-teal-2/60 hover:bg-teal/10">
                  {t(e)}
                </span>
              ))}
            </div>

            {/* timeline */}
            <h3 className="ab-reveal mt-16 text-[13px] uppercase tracking-[0.18em] text-coral">{ar ? 'المسيرة' : 'Training & career'}</h3>
            <ol className="ab-timeline relative mt-6 ps-8">
              <span className="absolute inset-y-2 start-[7px] w-px bg-fg/10" />
              <span className="ab-line absolute inset-y-2 start-[7px] w-px origin-top bg-gradient-to-b from-coral via-coral to-teal-2" />
              {a.timeline.map((m) => (
                <li key={m.id} className="relative pb-9 last:pb-0">
                  <span className="ab-dot absolute -start-8 top-1.5 h-[15px] w-[15px] rounded-full border-[3px] border-[#0d3437]" />
                  <div className="font-serif text-sm tracking-wider text-coral-2">{m.year}</div>
                  <div className="mt-1 text-lg font-semibold text-ivory">{t(m.title)}</div>
                  <div className="text-[14px] text-mist">{t(m.detail)}</div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}

import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { Award, BadgeCheck, Building2, CalendarDays, GraduationCap, Languages, MapPin, Quote, ScrollText } from 'lucide-react'
import SpotlightCard from '../components/reactbits/SpotlightCard'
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
      // the career line grows down on phones and across on wider screens
      const mm = gsap.matchMedia()
      mm.add('(max-width: 767px)', () => {
        gsap.fromTo('.ab-line', { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '.ab-timeline', start: 'top 75%', end: 'bottom 60%', scrub: true } })
      })
      mm.add('(min-width: 768px)', () => {
        gsap.fromTo('.ab-line', { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: { trigger: '.ab-timeline', start: 'top 85%', end: 'top 45%', scrub: true } })
      })
      gsap.utils.toArray<HTMLElement>('.ab-dot').forEach((el) => {
        gsap.fromTo(el, { scale: 0.4 }, { scale: 1, duration: 0.5, scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none reverse' } })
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
    <section id="doctor" ref={root} className="theme-dark relative bg-ink overflow-hidden">
      <div className="pointer-events-none absolute inset-0 opacity-[0.07] [background-image:linear-gradient(rgb(255_255_255/.6)_1px,transparent_1px),linear-gradient(90deg,rgb(255_255_255/.6)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:linear-gradient(180deg,#000,transparent_70%)]" />

      <div className="relative mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-24">
        {/* -------- heading -------- */}
        <div className="ab-reveal mb-14 flex flex-col gap-6 md:mb-20 md:flex-row md:items-end md:justify-between">
          <div>
            <Eyebrow>{ar ? 'عن الدكتور' : 'About the doctor'}</Eyebrow>
            <h2 className="font-display text-[clamp(2.4rem,5.4vw,4.4rem)] font-semibold leading-[1.05] text-ivory">{t(c.doctorName)}</h2>
            <div className="mt-3 text-[15px] text-accent">{t(c.doctorTitle)}</div>
          </div>
          <div className="flex flex-wrap gap-2">
            {c.stats.slice(0, 3).map((s) => (
              <div key={s.id} className="rounded-2xl border border-fg/10 bg-fg/[0.04] px-4 py-3">
                <div className="font-latin text-3xl text-ivory">
                  {s.value}
                  <span className="text-accent">{t(s.suffix)}</span>
                </div>
                <div className="max-w-[9rem] text-[11.5px] leading-4 text-mist">{t(s.label)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* -------- portrait column -------- */}
          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="ab-portrait relative aspect-[4/5] overflow-hidden rounded-[36px] bg-[#F7F4DC]">
              {/* red arc from the logo's S, as on the clinic sign */}
              <div className="absolute -end-[22%] -top-[16%] aspect-square w-[74%] rounded-full border-[clamp(28px,3vw,44px)] border-red" />
              {photo ? (
                <img src={PORTRAIT_SRC} alt={t(c.doctorName)} onError={() => setPhoto(false)} className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto object-contain object-bottom" />
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
                  <span className="rounded-full border border-dashed border-[#162D54]/40 px-4 py-1.5 text-xs text-[#162D54]">
                    {ar ? '[صورة الدكتور بعد جلسة التصوير]' : '[Doctor portrait after the photo shoot]'}
                  </span>
                </div>
              )}
              <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-navy p-4 text-[#F7F4DC]">
                <Quote className="mb-2 h-5 w-5 text-accent" />
                <p className="font-display text-lg leading-snug">{t(a.quote)}</p>
              </div>
            </div>

            <dl className="mt-5 grid grid-cols-2 gap-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-2xl border border-fg/10 bg-fg/[0.03] p-4">
                  <dt className="flex items-center gap-2 text-[11.5px] uppercase tracking-wider text-mist">
                    <f.icon className="h-3.5 w-3.5 text-accent" />
                    {f.label}
                  </dt>
                  <dd className="mt-1.5 text-[14px] leading-5 text-ivory">{f.value}</dd>
                </div>
              ))}
            </dl>
          </aside>

          {/* -------- story column -------- */}
          <div>
            <p className="ab-lead font-display font-medium text-[clamp(1.6rem,3vw,2.35rem)] leading-[1.45] text-ivory">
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
            <h3 className="ab-reveal mt-16 text-[13px] uppercase tracking-[0.18em] text-accent">{ar ? 'المؤهلات والعضويات' : 'Credentials & memberships'}</h3>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {a.credentials.map((cr, i) => {
                const Icon = credIcons[i % credIcons.length]
                return (
                  <SpotlightCard key={cr.id} spotlightColor="rgba(8,122,122,0.22)" className="ab-reveal rounded-[22px] p-5" style={spot}>
                    <div className="flex items-start gap-4">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-accent text-navy">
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

            {/* expertise */}
            <h3 className="ab-reveal mt-16 text-[13px] uppercase tracking-[0.18em] text-accent">{ar ? 'مجالات الخبرة' : 'Areas of expertise'}</h3>
            <div className="ab-reveal mt-5 flex flex-wrap gap-2.5">
              {a.expertise.map((e) => (
                <span key={e.en} className="rounded-full border border-fg/15 bg-fg/[0.04] px-4 py-2 text-[14px] text-ivory/90 transition hover:border-teal-2/60 hover:bg-teal/10">
                  {t(e)}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* -------- philosophy -------- */}
        <h3 className="ab-reveal mt-16 text-[13px] uppercase tracking-[0.18em] text-accent md:mt-20">{ar ? 'طريقته في العلاج' : 'How he practises'}</h3>
        <div className="mt-5 grid gap-px overflow-hidden rounded-[26px] bg-fg/25 md:grid-cols-3">
          {a.pillars.map((p, i) => (
            <div key={p.id} className="bg-teal p-6 md:p-8">
              <div className="font-latin text-5xl font-medium text-accent">0{i + 1}</div>
              <div className="mt-4 text-xl font-semibold text-white">{t(p.title)}</div>
              <p className="mt-2 text-[15px] leading-7 text-white">{t(p.body)}</p>
            </div>
          ))}
        </div>

        {/* -------- timeline: down the side on phones, across the page from md up -------- */}
        <h3 className="ab-reveal mt-16 text-[13px] uppercase tracking-[0.18em] text-accent md:mt-20">{ar ? 'المسيرة' : 'Training & career'}</h3>
        <ol className="ab-timeline relative mt-6 ps-8 md:mt-8 md:grid md:grid-cols-4 md:gap-8 md:ps-0">
          <span aria-hidden="true" className="absolute inset-y-2 start-[7px] w-px bg-fg/15 md:inset-x-0 md:bottom-auto md:top-[7px] md:h-px md:w-auto" />
          <span aria-hidden="true" className="ab-line absolute inset-y-2 start-[7px] w-px origin-top bg-accent md:inset-x-0 md:bottom-auto md:top-[7px] md:h-px md:w-auto md:origin-left md:rtl:origin-right" />
          {a.timeline.map((m) => (
            <li key={m.id} className="relative pb-9 last:pb-0 md:pb-0 md:pt-9">
              <span className="ab-dot absolute -start-8 top-1.5 h-[15px] w-[15px] rounded-full bg-red ring-4 ring-ink md:start-0 md:top-0" />
              <div className="font-latin text-sm tracking-wider text-accent">{m.year}</div>
              <div className="mt-1 text-lg font-semibold leading-snug text-ivory">{t(m.title)}</div>
              <div className="mt-1 text-[14px] text-mist">{t(m.detail)}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

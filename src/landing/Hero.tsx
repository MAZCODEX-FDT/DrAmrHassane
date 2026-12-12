import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowDown, MessageCircle, ShieldCheck, Stethoscope, Sun } from 'lucide-react'
import Aurora from '../components/reactbits/Aurora'
import BlurText from '../components/reactbits/BlurText'
import ShinyText from '../components/reactbits/ShinyText'
import Magnet from '../components/reactbits/Magnet'
import CountUp from '../components/reactbits/CountUp'
import TextRotate from '../components/ui/TextRotate'
import LiquidButton from '../components/ui/LiquidButton'
import { Monogram } from './Chrome'
import { gsap, scrollToId } from '../lib/smooth'
import { useLang } from '../lib/i18n'
import { useContent } from '../lib/store'

const DOCTOR_SRC = `${import.meta.env.BASE_URL}doctor.webp`

/* Elegant stand-in until the real cut-out photo (public/doctor.webp) is added. */
function DoctorSilhouette({ label }: { label: string }) {
  return (
    <div className="relative flex h-full w-full items-end justify-center">
      <svg viewBox="0 0 400 520" className="h-[88%] w-auto drop-shadow-[0_30px_40px_rgba(0,0,0,0.35)]" aria-hidden="true">
        <defs>
          <linearGradient id="coat" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="1" stopColor="#dfe9e8" />
          </linearGradient>
          <linearGradient id="skin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F3EDE6" stopOpacity="0.9" />
            <stop offset="1" stopColor="#F3EDE6" stopOpacity="0.55" />
          </linearGradient>
          <linearGradient id="scrub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#195A5F" />
            <stop offset="1" stopColor="#0f3e42" />
          </linearGradient>
        </defs>
        {/* monochrome bust: an honest placeholder, not a fake face */}
        <ellipse cx="200" cy="132" rx="64" ry="78" fill="url(#skin)" />
        <path d="M172 196 h56 v58 c0 10 -56 10 -56 0 z" fill="url(#skin)" />
        <path d="M40 520 C 40 350, 100 262, 200 250 C 300 262, 360 350, 360 520 Z" fill="url(#coat)" />
        <path d="M166 256 L 200 350 L 234 256 C 222 262, 178 262, 166 256 Z" fill="url(#scrub)" />
        <path d="M166 256 L 200 350 L 150 520 M234 256 L 200 350 L 250 520" stroke="#cfdcda" strokeWidth="3" fill="none" />
        <path d="M150 270 C 128 340, 132 392, 176 410 M250 270 C 272 340, 268 392, 224 410" stroke="#195A5F" strokeWidth="6" fill="none" strokeLinecap="round" />
        <circle cx="200" cy="414" r="14" fill="#D97F6C" stroke="#195A5F" strokeWidth="5" />
        {/* pocket cross */}
        <g transform="translate(270 372) scale(0.22)">
          <path d="M57 60 V18 A10.5 10.5 0 0 1 78 18 V122 A11 11 0 0 0 100 122 V82 M25 60 H155 M5 82 H130" stroke="#12B8B0" strokeWidth="11" fill="none" strokeLinecap="round" />
        </g>
      </svg>
      <span className="absolute bottom-6 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-dashed border-white/40 bg-black/25 px-4 py-1.5 text-[11px] text-white/85 backdrop-blur">
        {label}
      </span>
    </div>
  )
}

export default function Hero({ ready }: { ready: boolean }) {
  const { t, lang } = useLang()
  const c = useContent()
  const ar = lang === 'ar'
  const root = useRef<HTMLElement>(null)
  const [photo, setPhoto] = useState(true)

  useGSAP(
    () => {
      if (!ready) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo('.h-arch', { clipPath: 'inset(100% 0% 0% 0% round 999px 999px 40px 40px)' }, { clipPath: 'inset(0% 0% 0% 0% round 999px 999px 40px 40px)', duration: 1.6, ease: 'expo.inOut' }, 0.1)
        .fromTo('.h-doc', { opacity: 0, y: 80, scale: 0.96 }, { opacity: 1, y: 0, scale: 1, duration: 1.6 }, 0.6)
        .fromTo('.h-fade', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.1 }, 0.4)
        .fromTo('.h-chip', { opacity: 0, y: 20, scale: 0.9 }, { opacity: 1, y: 0, scale: 1, duration: 1, stagger: 0.15 }, 1.2)
        .fromTo('.h-stat', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 1)

      // gentle float on the credential chips
      gsap.utils.toArray<HTMLElement>('.h-chip').forEach((el, i) => {
        gsap.to(el, { y: i % 2 ? 10 : -10, duration: 3 + i * 0.6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 2 + i * 0.3 })
      })

      // scroll: doctor drifts up slower than the page, arch scales a touch
      gsap.to('.h-doc', { yPercent: -8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.h-arch', { scale: 1.06, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } })
      gsap.to('.h-text', { yPercent: 12, opacity: 0.3, ease: 'none', scrollTrigger: { trigger: root.current, start: 'center center', end: 'bottom top', scrub: true } })
    },
    { scope: root, dependencies: [ready] },
  )

  const chips = [
    { icon: Stethoscope, a: 'دوبلكس في نفس الكشف', e: 'Duplex in the same visit' },
    { icon: Sun, a: 'مرواح في نفس اليوم', e: 'Home the same day' },
    { icon: ShieldCheck, a: 'خطة مكتوبة قبل أي إجراء', e: 'Written plan first' },
  ]

  return (
    <section ref={root} id="top" className="theme-light relative overflow-hidden bg-ink">
      {/* soft brand washes */}
      <div className="pointer-events-none absolute -top-40 end-[-10%] h-[620px] w-[620px] rounded-full bg-[#12B8B0]/15 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-[-20%] start-[-10%] h-[520px] w-[520px] rounded-full bg-[#D97F6C]/15 blur-[120px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgb(25_90_95/0.18)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_at_30%_40%,#000,transparent_70%)]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 pt-32 md:px-8 lg:min-h-[100svh] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-6 lg:pb-10 lg:pt-28">
        {/* ---------- text ---------- */}
        <div className="h-text">
          <div className="h-fade mb-7 inline-flex w-fit items-center gap-3 rounded-full border border-fg/15 bg-white/70 px-4 py-2 opacity-0 shadow-sm backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-teal" />
            </span>
            <ShinyText text={t(c.hero.eyebrow)} color="#195A5F" shineColor="#12B8B0" speed={3} className="text-[13px] font-medium tracking-wide" />
          </div>

          {ready ? (
            <h1 className="font-display text-[clamp(2.6rem,5.4vw,4.9rem)] font-semibold leading-[1.08] text-ivory">
              <BlurText key={lang + t(c.hero.title)} text={t(c.hero.title)} animateBy="words" delay={120} trigger="load" className="justify-start" />
              <span className="text-coral-grad block pb-2 text-[0.8em]">
                <TextRotate items={c.hero.rotating.map((r) => t(r))} />
              </span>
            </h1>
          ) : (
            <div className="h-[clamp(6rem,14vw,12rem)]" />
          )}

          <p className="h-fade mt-6 max-w-xl text-[17px] leading-8 text-mist opacity-0 md:text-lg">{t(c.hero.subtitle)}</p>

          <div className="h-fade mt-9 flex flex-wrap items-center gap-3 opacity-0">
            <Magnet padding={60} magnetStrength={4}>
              <LiquidButton variant="teal" href="#booking" onClick={(e) => { e.preventDefault(); scrollToId('booking') }}>
                <MessageCircle className="h-4 w-4" />
                {t(c.hero.cta)}
              </LiquidButton>
            </Magnet>
            <LiquidButton variant="glass" href="#doctor" onClick={(e) => { e.preventDefault(); scrollToId('doctor') }}>
              {ar ? 'تعرّف على الدكتور' : 'Meet the doctor'}
              <ArrowDown className="h-4 w-4" />
            </LiquidButton>
          </div>

          <dl className="mt-12 grid max-w-xl grid-cols-2 gap-x-6 gap-y-6 border-t border-fg/10 pt-8 sm:grid-cols-4">
            {c.stats.map((s) => (
              <div key={s.id} className="h-stat opacity-0">
                <dt className="sr-only">{t(s.label)}</dt>
                <dd className="font-serif text-4xl font-medium text-navy">
                  <CountUp to={s.value} duration={2} trigger="view" />
                  <span className="text-coral">{t(s.suffix)}</span>
                </dd>
                <dd className="mt-1 text-[12.5px] leading-5 text-mist">{t(s.label)}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* ---------- doctor ---------- */}
        <div className="relative order-first mx-auto aspect-[4/5] w-full max-w-[340px] sm:max-w-[420px] lg:order-none lg:mt-10 lg:max-w-[520px]">
          {/* arch */}
          <div className="h-arch absolute inset-x-[6%] bottom-0 top-[12%] overflow-hidden rounded-t-[999px] rounded-b-[40px] bg-[linear-gradient(170deg,#1d6a70_0%,#195A5F_45%,#0f3e42_100%)] shadow-[0_40px_80px_-30px_rgba(25,90,95,0.6)]">
            <div className="absolute inset-0 opacity-70 mix-blend-screen">
              <Aurora colorStops={['#195A5F', '#12B8B0', '#D97F6C']} amplitude={0.8} blend={0.7} speed={0.4} height={0.6} glow={0.6} brightness={0.9} />
            </div>
            <svg className="absolute inset-0 h-full w-full opacity-30" viewBox="0 0 400 500" preserveAspectRatio="none" aria-hidden="true">
              <path d="M-20 380 C 80 320, 140 420, 220 360 S 360 300, 420 340" stroke="#F3EDE6" strokeWidth="1" fill="none" />
              <path d="M-20 420 C 90 360, 150 460, 230 400 S 360 340, 420 380" stroke="#D97F6C" strokeWidth="1" fill="none" />
            </svg>
          </div>
          {/* ring */}
          <div className="pointer-events-none absolute inset-x-[2%] bottom-[-2%] top-[8%] rounded-t-[999px] rounded-b-[48px] border border-fg/15" />

          {/* cut-out doctor: clipped to the arch's sides and base, head free to rise above it */}
          <div className="h-doc absolute inset-x-[6%] bottom-0 top-0 opacity-0">
            {photo ? (
              <div className="absolute inset-0 [clip-path:inset(0_0_0_0_round_0_0_40px_40px)]">
                <img
                  src={DOCTOR_SRC}
                  alt={t(c.doctorName)}
                  width={651}
                  height={706}
                  onError={() => setPhoto(false)}
                  className="absolute bottom-0 left-1/2 h-[90%] w-auto max-w-none -translate-x-[57%] drop-shadow-[0_20px_30px_rgba(15,62,66,0.45)]"
                />
              </div>
            ) : (
              <div className="absolute inset-x-0 bottom-0 top-[12%]">
                <DoctorSilhouette label={ar ? '[صورة الدكتور مفرّغة، من غير خلفية]' : '[Doctor cut-out photo, no background]'} />
              </div>
            )}
          </div>
          <div className="pointer-events-none absolute inset-x-[6%] bottom-0 z-20 h-24 rounded-b-[40px] bg-gradient-to-t from-[#0f3e42] to-transparent" />

          {/* name plate */}
          <div className="absolute bottom-5 left-1/2 z-30 w-[78%] -translate-x-1/2">
            <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3 shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
              <Monogram className="h-8 w-8 shrink-0" />
              <div className="min-w-0 leading-tight">
                <div className="truncate font-display text-lg font-semibold text-ivory">{t(c.doctorName)}</div>
                <div className="truncate text-[11.5px] text-mist">{ar ? 'استشاري جراحة الأوعية الدموية والدوالي' : 'Consultant Vascular & Vein Surgeon'}</div>
              </div>
            </div>
          </div>

          {/* floating chips */}
          {chips.map((ch, i) => (
            <div
              key={ch.e}
              className={`h-chip glass absolute z-30 hidden items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-[13px] font-medium text-ivory opacity-0 shadow-[0_16px_40px_-16px_rgba(15,62,66,0.45)] sm:flex ${
                i === 0 ? 'start-[-8%] top-[34%]' : i === 1 ? 'end-[-6%] top-[22%]' : 'end-[-8%] top-[58%]'
              }`}
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-teal/15 text-navy">
                <ch.icon className="h-4 w-4" />
              </span>
              {ar ? ch.a : ch.e}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

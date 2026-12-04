import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { ArrowDown, MessageCircle } from 'lucide-react'
import Aurora from '../components/reactbits/Aurora'
import BlurText from '../components/reactbits/BlurText'
import ShinyText from '../components/reactbits/ShinyText'
import Magnet from '../components/reactbits/Magnet'
import CountUp from '../components/reactbits/CountUp'
import TextRotate from '../components/ui/TextRotate'
import LiquidButton from '../components/ui/LiquidButton'
import { gsap, scrollToId } from '../lib/smooth'
import { useLang } from '../lib/i18n'
import { useContent } from '../lib/store'

export default function Hero({ ready }: { ready: boolean }) {
  const { t, lang } = useLang()
  const c = useContent()
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      if (!ready) return
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.fromTo('.h-fade', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 1.2, stagger: 0.12 }, 0.5)
      tl.fromTo('.h-stat', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1, stagger: 0.08 }, 0.9)
      // parallax-out on scroll
      gsap.to('.h-content', {
        yPercent: 18,
        opacity: 0.2,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.fromTo(
        '.h-vein',
        { strokeDashoffset: 1400 },
        { strokeDashoffset: 0, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom 20%', scrub: 1 } },
      )
    },
    { scope: root, dependencies: [ready] },
  )

  return (
    <section ref={root} id="top" className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 opacity-80">
        <Aurora colorStops={['#195A5F', '#12B8B0', '#D97F6C']} amplitude={0.9} blend={0.6} speed={0.5} height={0.5} glow={0.5} brightness={0.85} />
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,#0a1d1f_75%)]" />
      <div className="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-ink to-transparent" />

      {/* vein line that draws on scroll */}
      <svg className="pointer-events-none absolute inset-y-0 end-[6%] hidden h-full w-48 md:block" viewBox="0 0 200 1000" preserveAspectRatio="none" aria-hidden="true">
        <path
          className="h-vein"
          d="M100 0 C 40 160, 170 280, 100 430 S 30 700, 110 830 S 150 950, 100 1000"
          fill="none"
          stroke="url(#hv)"
          strokeWidth="1.5"
          strokeDasharray="1400"
        />
        <defs>
          <linearGradient id="hv" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#D97F6C" stopOpacity="0" />
            <stop offset="0.4" stopColor="#D97F6C" />
            <stop offset="1" stopColor="#5fd6cf" />
          </linearGradient>
        </defs>
      </svg>

      <div className="h-content relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-5 pb-16 pt-40 md:px-8">
        <div className="h-fade mb-7 inline-flex w-fit items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 opacity-0 backdrop-blur">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-teal-2 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-teal-2" />
          </span>
          <ShinyText text={t(c.hero.eyebrow)} color="#a9c0be" shineColor="#f7d9cf" speed={3} className="text-[13px] tracking-wide" />
        </div>

        {ready && (
          <h1 className="font-display text-[clamp(2.8rem,8vw,6.6rem)] font-medium leading-[1.05] text-ivory">
            <BlurText key={lang + t(c.hero.title)} text={t(c.hero.title)} animateBy="words" delay={120} trigger="load" className="justify-start" />
            <span className="text-coral-grad block">
              <TextRotate items={c.hero.rotating.map((r) => t(r))} />
            </span>
          </h1>
        )}
        {!ready && <div className="h-[clamp(6rem,17vw,14rem)]" />}

        <p className="h-fade mt-8 max-w-2xl text-[17px] leading-8 text-mist opacity-0 md:text-lg">{t(c.hero.subtitle)}</p>

        <div className="h-fade mt-10 flex flex-wrap items-center gap-4 opacity-0">
          <Magnet padding={60} magnetStrength={4}>
            <LiquidButton href="#booking" onClick={(e) => { e.preventDefault(); scrollToId('booking') }}>
              <MessageCircle className="h-4 w-4" />
              {t(c.hero.cta)}
            </LiquidButton>
          </Magnet>
          <LiquidButton variant="glass" href="#treatments" onClick={(e) => { e.preventDefault(); scrollToId('treatments') }}>
            {lang === 'ar' ? 'اكتشف العلاجات' : 'Explore treatments'}
            <ArrowDown className="h-4 w-4" />
          </LiquidButton>
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 md:grid-cols-4">
          {c.stats.map((s) => (
            <div key={s.id} className="h-stat bg-ink/70 p-5 opacity-0 backdrop-blur-md md:p-6">
              <dt className="sr-only">{t(s.label)}</dt>
              <dd className="font-serif text-4xl text-ivory md:text-5xl">
                <CountUp to={s.value} duration={2} trigger="view" />
                <span className="text-coral-2">{t(s.suffix)}</span>
              </dd>
              <dd className="mt-2 text-[13px] leading-5 text-mist">{t(s.label)}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}

import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useGSAP } from '@gsap/react'
import { Menu, X, MessageCircle } from 'lucide-react'
import { gsap, getLenis, scrollToId } from '../lib/smooth'
import { useLang, ui } from '../lib/i18n'
import { useContent } from '../lib/store'

type LogoVariant = 'name' | 'full' | 'mark' | 'hname' | 'hfull'
const LOGO_RATIO: Record<LogoVariant, string> = { name: '627 / 250', full: '627 / 522', mark: '140 / 113', hname: '1260 / 112', hfull: '1260 / 335' }

/**
 * Official Dr. Amro Hassane logo in its original colours (official palette, 15 Dec 2026).
 * The lettering follows `currentColor` (white/cream on navy via text-ivory, navy on light),
 * and the "DR." / bar / arc accents are Signature Red #E20505.
 *  - name: stacked DR. AMRO / HASSANE   - full: stacked + credentials   - mark: DR. + bar
 *  - hname: one-line DR. AMRO HASSANE   - hfull: one-line name + centred credentials
 */
export function Logo({
  variant = 'name',
  className = '',
  accent = '#E20505',
  label = 'Dr. Amro Hassane',
}: {
  variant?: LogoVariant
  className?: string
  accent?: string
  label?: string
}) {
  const base = import.meta.env.BASE_URL
  const mask = (file: string) => {
    const v = `url(${base}logo/${file}) center / contain no-repeat`
    return { WebkitMask: v, mask: v }
  }
  return (
    <span role="img" aria-label={label} className={`relative inline-block shrink-0 ${className}`} style={{ aspectRatio: LOGO_RATIO[variant] }}>
      {variant !== 'mark' && <span className="absolute inset-0" style={{ ...mask(`${variant}-text.svg`), backgroundColor: 'currentColor' }} />}
      <span className="absolute inset-0" style={{ ...mask(`${variant}-accent.svg`), backgroundColor: accent }} />
    </span>
  )
}

export function Monogram({ className = '', color = '#E20505' }: { className?: string; color?: string }) {
  // Compact logo mark ("DR." + bar from the official logo), used in small badges.
  return <Logo variant="mark" className={className} accent={color} />
}

export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const { t, lang } = useLang()
  const content = useContent()

  useGSAP(
    () => {
      getLenis()?.stop()
      const tl = gsap.timeline({
        defaults: { ease: 'power3.inOut' },
        onComplete: () => {
          getLenis()?.start()
          onDone()
        },
      })
      tl.fromTo('.pl-path', { strokeDashoffset: 600 }, { strokeDashoffset: 0, duration: 1.4 })
        .fromTo('.pl-name', { opacity: 0, y: 16, filter: 'blur(8px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8 }, '-=0.6')
        .fromTo('.pl-line', { scaleX: 0 }, { scaleX: 1, duration: 0.7 }, '-=0.4')
        .to('.pl-inner', { opacity: 0, y: -20, duration: 0.5 }, '+=0.25')
        .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
    },
    { scope: root },
  )

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex items-center justify-center bg-ink">
      <div className="pl-inner flex flex-col items-center gap-6">
        <svg viewBox="0 0 120 200" className="h-28 w-auto">
          <path
            className="pl-path"
            d="M60 5 C 30 50, 90 80, 60 120 S 40 170, 60 195"
            fill="none"
            stroke="#D97F6C"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="600"
          />
        </svg>
        <div className="pl-name text-ivory" lang={lang}>
          <Logo variant="hfull" className="h-20 w-[301px] md:h-24 md:w-[361px]" label={t(content.doctorName)} />
        </div>
        <div className="pl-line hairline w-48 origin-center" />
      </div>
    </div>
  )
}

export function Nav() {
  const { t, lang, setLang } = useLang()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const content = useContent()
  const navigate = useNavigate()
  const onLanding = useLocation().pathname === '/'

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  useEffect(() => {
    const l = getLenis()
    if (open) l?.stop()
    else l?.start()
  }, [open])

  const links = [
    ['treatments', ui.nav.treatments],
    ['journey', ui.nav.journey],
    ['doctor', ui.nav.doctor],
    ['faq', ui.nav.faq],
    ['location', ui.nav.contact],
  ] as const

  // On the landing page scroll to the section; elsewhere (blog) go home and let Landing scroll to /#id.
  const go = (id: string) => {
    setOpen(false)
    if (onLanding) setTimeout(() => scrollToId(id), 50)
    else navigate(`/#${id}`)
  }

  return (
    <>
      {content.showAnnouncement && (
        <div className="relative z-40 border-b border-fg/5 bg-ink-2/80 py-2 text-center text-xs tracking-wide text-coral-2/90">
          {t(content.announcement)}
        </div>
      )}
      <header className={`fixed inset-x-0 z-50 transition-all duration-500 ${scrolled ? 'top-3' : content.showAnnouncement ? 'top-12' : 'top-5'}`}>
        <nav
          className={`mx-auto flex max-w-6xl items-center justify-between gap-4 rounded-full px-3 py-2 ps-5 transition-all duration-500 md:mx-6 lg:mx-auto ${
            scrolled ? 'glass shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)]' : 'border border-transparent'
          } mx-4`}
        >
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault()
              if (onLanding) getLenis()?.scrollTo(0)
              else navigate('/')
            }}
            className="flex items-center gap-3"
          >
            <Logo variant="hname" className="h-[18px] w-[203px] text-ivory md:h-[22px] md:w-[248px]" label={t(content.doctorName)} />
            <span className="hidden border-s border-fg/10 ps-3 text-[11px] leading-tight text-mist xl:block">
              {lang === 'ar' ? 'جراحة الأوعية والدوالي' : 'Vascular & Vein Surgery'}
            </span>
          </a>
          <ul className="hidden items-center gap-1 lg:flex">
            {links.map(([id, label]) => (
              <li key={id}>
                <button onClick={() => go(id)} className="rounded-full px-4 py-2 text-sm text-ivory/75 transition hover:bg-fg/5 hover:text-ivory">
                  {t(label)}
                </button>
              </li>
            ))}
            <li>
              <Link to="/blog" className="block rounded-full px-4 py-2 text-sm text-ivory/75 transition hover:bg-fg/5 hover:text-ivory">
                {t(ui.nav.blog)}
              </Link>
            </li>
          </ul>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="rounded-full border border-fg/10 px-3 py-2 text-xs font-semibold tracking-wider text-ivory/80 transition hover:border-coral/50 hover:text-coral-2"
              aria-label="Switch language"
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
            <button
              onClick={() => go('booking')}
              className="hidden items-center gap-2 rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal sm:flex"
            >
              <MessageCircle className="h-4 w-4" />
              {t(ui.nav.book)}
            </button>
            <button onClick={() => setOpen(true)} className="rounded-full border border-fg/10 p-2.5 lg:hidden" aria-label="Menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </nav>
      </header>

      <div
        className={`fixed inset-0 z-[70] bg-ink/95 backdrop-blur-xl transition-all duration-500 lg:hidden ${open ? 'opacity-100' : 'pointer-events-none opacity-0'}`}
      >
        <button onClick={() => setOpen(false)} className="absolute end-6 top-6 rounded-full border border-fg/10 p-3" aria-label="Close">
          <X className="h-5 w-5" />
        </button>
        <ul className="flex h-full flex-col items-center justify-center gap-6">
          {links.map(([id, label], i) => (
            <li key={id} style={{ transitionDelay: `${open ? i * 60 : 0}ms` }} className={`transition-all duration-500 ${open ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
              <button onClick={() => go(id)} className="font-display text-4xl text-ivory">
                {t(label)}
              </button>
            </li>
          ))}
          <li>
            <Link to="/blog" onClick={() => setOpen(false)} className="font-display text-4xl text-ivory">
              {t(ui.nav.blog)}
            </Link>
          </li>
          <li>
            <button onClick={() => go('booking')} className="mt-4 rounded-full bg-navy px-8 py-4 font-semibold text-white">
              {t(content.hero.cta)}
            </button>
          </li>
        </ul>
      </div>
    </>
  )
}

export function StickyCTA() {
  const { t } = useLang()
  const content = useContent()
  const [show, setShow] = useState(false)
  useEffect(() => {
    const on = () => setShow(window.scrollY > window.innerHeight * 0.8)
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  return (
    <button
      onClick={() => scrollToId('booking')}
      className={`fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full bg-[linear-gradient(110deg,#c4644f,#f7d9cf_45%,#D97F6C)] px-6 py-3.5 text-sm font-bold text-[#162D54] shadow-[0_14px_40px_-10px_rgba(217,127,108,0.8)] transition-all duration-500 md:hidden ${
        show ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-24 opacity-0'
      }`}
    >
      <MessageCircle className="h-4 w-4" />
      {t(content.hero.cta)}
    </button>
  )
}

/** Floating WhatsApp button on every screen size; hidden until the clinic's number is set in the dashboard */
export function WhatsAppFab() {
  const c = useContent()
  const { lang } = useLang()
  const number = c.whatsapp.replace(/\D/g, '')
  if (!number) return null
  const text = lang === 'ar' ? 'أهلاً، عايز/ة أحجز استشارة' : 'Hello, I would like to book a consultation'
  return (
    <a
      href={`https://wa.me/${number}?text=${encodeURIComponent(text)}`}
      target="_blank"
      rel="noopener"
      aria-label={lang === 'ar' ? 'تواصل معنا على واتساب' : 'Chat with us on WhatsApp'}
      className="fixed bottom-20 end-5 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25d366] text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.7)] transition hover:scale-105 md:bottom-6"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="currentColor" aria-hidden="true">
        <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.05-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.22 1.36.19 1.87.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35M12.05 21.5h-.01a9.4 9.4 0 0 1-4.8-1.32l-.34-.2-3.57.94.95-3.48-.22-.36a9.4 9.4 0 0 1-1.44-5.02c0-5.2 4.23-9.43 9.44-9.43 2.52 0 4.89.98 6.67 2.77a9.37 9.37 0 0 1 2.76 6.67c0 5.2-4.24 9.43-9.44 9.43m8.03-17.46A11.3 11.3 0 0 0 12.05.72C5.79.72.7 5.8.7 12.07c0 2 .52 3.95 1.52 5.67L.6 23.28l5.66-1.48a11.3 11.3 0 0 0 5.78 1.47h.01c6.26 0 11.35-5.09 11.35-11.35 0-3.03-1.18-5.88-3.33-8.03" />
      </svg>
    </a>
  )
}

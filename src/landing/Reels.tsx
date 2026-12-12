import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'motion/react'
import { ArrowUpRight, Play, X } from 'lucide-react'
import { Eyebrow, H2 } from './Sections'
import { useLang } from '../lib/i18n'

// Filled in at build time by scripts/fetch-reels.mjs. Until Instagram is
// connected the file does not exist and the section shows placeholder cards.
type Reel = { id: string; permalink: string; caption: string; timestamp: string; cover: string }
type Feed = { username: string; updatedAt: string; items: Reel[] }

const base = import.meta.env.BASE_URL

function useReelsFeed() {
  const [feed, setFeed] = useState<Feed | null>(null)
  useEffect(() => {
    let alive = true
    fetch(`${base}reels/reels.json`, { cache: 'no-cache' })
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Feed | null) => {
        if (alive && d?.items?.length) setFeed(d)
      })
      .catch(() => {})
    return () => {
      alive = false
    }
  }, [])
  return feed
}

export function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  )
}

// https://www.instagram.com/reel/ABC/  ->  https://www.instagram.com/reel/ABC/embed
function embedUrl(permalink: string) {
  const u = new URL(permalink)
  const path = u.pathname.replace(/\/+$/, '')
  return `https://www.instagram.com${path}/embed/`
}

function ReelPlayer({ reel, onClose }: { reel: Reel; onClose: () => void }) {
  const { lang } = useLang()
  const ar = lang === 'ar'
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [onClose])
  return createPortal(
    <motion.div
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#071416]/85 p-4 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={ar ? 'مشاهدة الريل' : 'Watch reel'}
      data-lenis-prevent
    >
      <motion.div
        className="relative flex h-[min(86vh,760px)] w-[min(92vw,420px)] flex-col overflow-hidden rounded-[26px] bg-white shadow-2xl"
        initial={{ scale: 0.94, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.96, y: 10 }}
        transition={{ duration: 0.35, ease: [0.2, 0.8, 0.2, 1] }}
        onClick={(e) => e.stopPropagation()}
      >
        <iframe src={embedUrl(reel.permalink)} title={reel.caption || 'Instagram reel'} className="min-h-0 w-full flex-1 border-0" allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen loading="lazy" />
        <a href={reel.permalink} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 bg-[#195A5F] py-3 text-sm font-medium text-white">
          <InstagramIcon className="h-4 w-4" />
          {ar ? 'افتح على إنستجرام' : 'Open on Instagram'}
        </a>
      </motion.div>
      <button onClick={onClose} className="absolute end-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20" aria-label={ar ? 'إغلاق' : 'Close'}>
        <X className="h-5 w-5" />
      </button>
    </motion.div>,
    document.body,
  )
}

const cardBase = 'group relative aspect-[9/16] w-[68vw] max-w-[300px] shrink-0 snap-center overflow-hidden rounded-[26px] md:w-auto md:max-w-none'

/* ---------------- Reels (latest from Instagram) ---------------- */
export function Reels() {
  const { lang } = useLang()
  const ar = lang === 'ar'
  const feed = useReelsFeed()
  const [open, setOpen] = useState<Reel | null>(null)
  const profile = feed?.username ? `https://www.instagram.com/${feed.username}/` : null
  const placeholders = ar
    ? ['هل دوالي الساقين خطيرة؟', 'الحقن ولا الليزر؟', 'الكشف فيه إيه؟']
    : ['Are varicose veins dangerous?', 'Injection or laser?', 'What happens at the visit?']

  return (
    <section id="reels" className="mx-auto max-w-6xl px-5 py-16 md:px-8">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <Eyebrow>{ar ? 'من الدكتور على إنستجرام' : 'From the doctor on Instagram'}</Eyebrow>
          <H2>{ar ? 'إجابات في دقيقة' : 'Answers in a minute'}</H2>
        </div>
        {profile && (
          <a href={profile} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-fg/15 px-5 py-3 text-sm text-ivory transition hover:border-coral hover:text-coral">
            <InstagramIcon className="h-4 w-4" />
            <span dir="ltr">@{feed!.username}</span>
            <ArrowUpRight className="h-4 w-4 rtl:-scale-x-100" />
          </a>
        )}
      </div>

      <div className={`-mx-5 flex snap-x gap-4 overflow-x-auto px-5 pb-4 scrollbar-thin md:mx-0 md:grid md:grid-cols-3 md:px-0`} data-lenis-prevent-horizontal>
        {feed
          ? feed.items.map((r) => (
              <button key={r.id} onClick={() => setOpen(r)} className={`${cardBase} bg-[#0f2729] text-start`} aria-label={(ar ? 'شغّل: ' : 'Play: ') + (r.caption || 'reel')}>
                <img src={`${base}${r.cover}`} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#071416]/90 via-[#071416]/15 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#D97F6C] shadow-lg shadow-black/30 transition group-hover:scale-110">
                    <Play className="h-6 w-6 translate-x-0.5 fill-white text-white" />
                  </span>
                </div>
                <div className="absolute end-4 top-4 rounded-full bg-black/35 p-2 text-white backdrop-blur">
                  <InstagramIcon className="h-4 w-4" />
                </div>
                {r.caption && (
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <p className="line-clamp-2 text-[14px] leading-6 text-white" dir="auto">
                      {r.caption}
                    </p>
                  </div>
                )}
              </button>
            ))
          : placeholders.map((r, i) => (
              <div key={r} className={`${cardBase} border border-fg/10 bg-gradient-to-b from-ink-3 to-ink`}>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(18,184,176,0.25),transparent_60%)]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-fg/20 bg-fg/10 backdrop-blur">
                    <Play className="h-6 w-6 fill-ivory text-ivory" />
                  </span>
                </div>
                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="font-serif text-sm text-coral/80">Reel 0{i + 1}</div>
                  <div className="mt-1 font-display text-xl text-ivory">{r}</div>
                  <div className="mt-2 text-xs text-mist/70">{ar ? '(الريلز هتظهر هنا تلقائي من إنستجرام)' : '(reels will appear here automatically from Instagram)'}</div>
                </div>
              </div>
            ))}
      </div>

      <AnimatePresence>{open && <ReelPlayer reel={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}

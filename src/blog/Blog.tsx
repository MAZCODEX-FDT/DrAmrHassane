import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, CalendarDays } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { useContent } from '../lib/store'
import { postImage, useLivePosts, type BlogPost } from '../lib/blog'
import { Logo } from '../landing/Chrome'
import { Footer } from '../landing/Sections'

function useMeta(title: string, description: string) {
  useEffect(() => {
    const prevTitle = document.title
    const tag = document.querySelector('meta[name="description"]')
    const prevDesc = tag?.getAttribute('content') ?? ''
    document.title = title
    tag?.setAttribute('content', description)
    return () => {
      document.title = prevTitle
      tag?.setAttribute('content', prevDesc)
    }
  }, [title, description])
}

function fmt(date: string, lang: string) {
  return new Date(`${date}T12:00:00`).toLocaleDateString(lang === 'ar' ? 'ar-EG' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

function Shell({ children }: { children: React.ReactNode }) {
  const { t, lang, setLang } = useLang()
  const c = useContent()
  return (
    <div className="theme-light min-h-screen bg-ink">
      <header className="border-b border-fg/5">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link to="/" className="flex items-center gap-3">
            <Logo className="h-10 text-ivory" label={t(c.doctorName)} />
            <span className="hidden border-s border-fg/10 ps-3 text-[11px] leading-tight text-mist sm:block">
              {lang === 'ar' ? 'جراحة الأوعية والدوالي' : 'Vascular & Vein Surgery'}
            </span>
          </Link>
          <nav className="flex items-center gap-2">
            <Link to="/blog" className="rounded-full px-4 py-2 text-sm text-ivory/75 transition hover:bg-fg/5 hover:text-ivory">
              {lang === 'ar' ? 'المقالات' : 'Articles'}
            </Link>
            <button
              onClick={() => setLang(lang === 'ar' ? 'en' : 'ar')}
              className="rounded-full border border-fg/10 px-3 py-2 text-xs font-semibold tracking-wider text-ivory/80 transition hover:border-coral/50 hover:text-coral-2"
              aria-label="Switch language"
            >
              {lang === 'ar' ? 'EN' : 'عربي'}
            </button>
            <Link to="/#booking" className="rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-teal">
              {lang === 'ar' ? 'احجز' : 'Book'}
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-5 py-12 md:px-8 md:py-16">{children}</main>
      <div className="theme-dark bg-ink">
        <Footer />
      </div>
    </div>
  )
}

function Card({ post }: { post: BlogPost }) {
  const { t, lang } = useLang()
  const img = postImage(post)
  return (
    <Link to={`/blog/${post.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-fg/10 bg-ink-2/40 transition hover:border-coral/40">
      {img && (
        <div className="aspect-[16/9] overflow-hidden bg-ink-2">
          <img src={img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
      <div className="mb-3 flex items-center gap-3 text-xs text-mist">
        <span className="rounded-full bg-teal/10 px-2.5 py-1 text-teal">{t(post.category)}</span>
        <span>{fmt(post.publishAt, lang)}</span>
      </div>
      <h2 className="font-display text-xl leading-snug text-ivory group-hover:text-coral">{t(post.title)}</h2>
      <p className="mt-3 text-sm leading-7 text-mist">{t(post.excerpt)}</p>
      </div>
    </Link>
  )
}

export function BlogIndex() {
  const { lang } = useLang()
  const posts = useLivePosts()
  useMeta(
    lang === 'ar' ? 'مقالات عن الدوالي والأوعية الدموية | د. عمرو حسان' : 'Vein & vascular articles | Dr. Amr Hassane',
    lang === 'ar'
      ? 'مقالات بسيطة عن دوالي الساقين والشعيرات والقدم السكري وشرايين الرجل، وإزاي تعرف إمتى تحتاج كشف.'
      : 'Plain-language articles on varicose and spider veins, diabetic foot and leg arteries, and when to get checked.',
  )
  return (
    <Shell>
      <h1 className="font-display text-4xl text-ivory md:text-5xl">{lang === 'ar' ? 'مقالات' : 'Articles'}</h1>
      <p className="mt-3 max-w-2xl text-mist">
        {lang === 'ar' ? 'معلومات للتوعية عن الأوردة والشرايين، مكتوبة ببساطة.' : 'Educational notes on veins and arteries, written plainly.'}
      </p>
      <div className="mt-10 grid gap-5 md:grid-cols-2">
        {posts.map((p) => (
          <Card key={p.slug} post={p} />
        ))}
      </div>
      {posts.length === 0 && <p className="mt-10 text-mist">{lang === 'ar' ? 'المقالات جاية قريب.' : 'Articles are coming soon.'}</p>}
    </Shell>
  )
}

export function BlogArticle() {
  const { slug } = useParams()
  const { t, lang } = useLang()
  const posts = useLivePosts()
  const post = posts.find((p) => p.slug === slug)
  useMeta(post ? `${t(post.title)} | ${lang === 'ar' ? 'د. عمرو حسان' : 'Dr. Amr Hassane'}` : lang === 'ar' ? 'المقال غير متاح' : 'Article not available', post ? t(post.excerpt) : '')
  const Back = lang === 'ar' ? ArrowRight : ArrowLeft

  if (!post)
    return (
      <Shell>
        <h1 className="font-display text-3xl text-ivory">{lang === 'ar' ? 'المقال ده مش متاح' : 'This article is not available'}</h1>
        <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-coral">
          <Back className="h-4 w-4" /> {lang === 'ar' ? 'كل المقالات' : 'All articles'}
        </Link>
      </Shell>
    )

  const cover = postImage(post)
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2)
  return (
    <Shell>
      <article className="mx-auto max-w-3xl">
        <Link to="/blog" className="mb-8 inline-flex items-center gap-2 text-sm text-mist hover:text-coral">
          <Back className="h-4 w-4" /> {lang === 'ar' ? 'كل المقالات' : 'All articles'}
        </Link>
        <div className="mb-4 flex items-center gap-3 text-xs text-mist">
          <span className="rounded-full bg-teal/10 px-2.5 py-1 text-teal">{t(post.category)}</span>
          <span className="inline-flex items-center gap-1">
            <CalendarDays className="h-3.5 w-3.5" /> {fmt(post.publishAt, lang)}
          </span>
        </div>
        <h1 className="font-display text-3xl leading-tight text-ivory md:text-4xl">{t(post.title)}</h1>
        <p className="mt-4 text-lg leading-8 text-mist">{t(post.excerpt)}</p>
        {cover && <img src={cover} alt={t(post.title)} className="mt-8 aspect-[16/9] w-full rounded-2xl object-cover" />}
        <div className="mt-8 space-y-5 text-[17px] leading-8 text-ivory/90">
          {t(post.body)
            .split(/\n\s*\n/)
            .map((para, i) => (
              <p key={i} className="whitespace-pre-line">
                {para.trim()}
              </p>
            ))}
        </div>
        <div className="mt-10 rounded-2xl border border-coral/20 bg-coral/[0.06] p-6">
          <p className="text-ivory">{lang === 'ar' ? 'عندك أعراض شبه دي؟ الكشف والدوبلر بيوضحوا الصورة.' : 'Have similar symptoms? An examination and duplex scan give a clear answer.'}</p>
          <Link to="/#booking" className="mt-4 inline-flex rounded-full bg-navy px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal">
            {lang === 'ar' ? 'احجز استشارة' : 'Book a consultation'}
          </Link>
        </div>
      </article>
      {more.length > 0 && (
        <div className="mx-auto mt-14 grid max-w-3xl gap-5 md:grid-cols-2">
          {more.map((p) => (
            <Card key={p.slug} post={p} />
          ))}
        </div>
      )}
    </Shell>
  )
}

import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useLang } from '../lib/i18n'
import { startAnalytics } from '../lib/analytics'
import { postImage, useLivePosts, type BlogPost } from '../lib/blog'
import { Nav } from '../landing/Chrome'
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

function Shell({ children }: { children: React.ReactNode }) {
  useEffect(() => startAnalytics(), [])
  return (
    <div className="theme-light min-h-screen bg-ink">
      <Nav />
      <main className="mx-auto max-w-5xl px-5 pb-12 pt-28 md:px-8 md:pb-16 md:pt-36">{children}</main>
      <div className="theme-dark bg-ink">
        <Footer />
      </div>
    </div>
  )
}

function Card({ post }: { post: BlogPost }) {
  const { t } = useLang()
  const img = postImage(post)
  return (
    <Link to={`/blog/${post.slug}`} className="group flex flex-col overflow-hidden rounded-2xl border border-fg/10 bg-ink-2/40 transition hover:border-accent/40">
      {img && (
        <div className="aspect-[16/9] overflow-hidden bg-ink-2">
          <img src={img} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6">
      <div className="mb-3 flex items-center gap-3 text-xs text-mist">
        <span className="rounded-full bg-teal/10 px-2.5 py-1 text-teal">{t(post.category)}</span>
      </div>
      <h2 className="font-display text-xl leading-snug text-ivory group-hover:text-accent">{t(post.title)}</h2>
      <p className="mt-3 text-sm leading-7 text-mist">{t(post.excerpt)}</p>
      </div>
    </Link>
  )
}

export function BlogIndex() {
  const { lang } = useLang()
  const posts = useLivePosts()
  useMeta(
    lang === 'ar' ? 'مقالات عن الدوالى والأوعية الدموية | د. عمرو حسان' : 'Vein & vascular articles | Dr. Amro Hassane',
    lang === 'ar'
      ? 'مقالات بسيطة عن دوالى الساقين والشعيرات والقدم السكرى وشرايين الرجل، وإزاى تعرف إمتى تحتاج كشف.'
      : 'Plain-language articles on varicose and spider veins, diabetic foot and leg arteries, and when to get checked.',
  )
  return (
    <Shell>
      <h1 className="font-display text-4xl text-ivory md:text-5xl">{lang === 'ar' ? 'مقالات' : 'Articles'}</h1>
      <p className="mt-3 max-w-2xl text-mist">
        {lang === 'ar' ? 'معلومات للتوعية عن الأوردة والشرايين، مكتوبة ببساطة.' : 'Educational notes on veins and arteries, written plainly.'}
      </p>
      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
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
  useMeta(post ? `${t(post.title)} | ${lang === 'ar' ? 'د. عمرو حسان' : 'Dr. Amro Hassane'}` : lang === 'ar' ? 'المقال غير متاح' : 'Article not available', post ? t(post.excerpt) : '')
  const Back = lang === 'ar' ? ArrowRight : ArrowLeft

  if (!post)
    return (
      <Shell>
        <h1 className="font-display text-3xl text-ivory">{lang === 'ar' ? 'المقال ده مش متاح' : 'This article is not available'}</h1>
        <Link to="/blog" className="mt-6 inline-flex items-center gap-2 text-accent">
          <Back className="h-4 w-4" /> {lang === 'ar' ? 'كل المقالات' : 'All articles'}
        </Link>
      </Shell>
    )

  const cover = postImage(post)
  const more = posts.filter((p) => p.slug !== post.slug).slice(0, 2)
  return (
    <Shell>
      <article className="mx-auto max-w-3xl">
        <Link to="/blog" className="mb-8 inline-flex items-center gap-2 text-sm text-mist hover:text-accent">
          <Back className="h-4 w-4" /> {lang === 'ar' ? 'كل المقالات' : 'All articles'}
        </Link>
        <div className="mb-4 flex items-center gap-3 text-xs text-mist">
          <span className="rounded-full bg-teal/10 px-2.5 py-1 text-teal">{t(post.category)}</span>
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
        <div className="mt-10 rounded-2xl border border-accent/20 bg-accent/[0.06] p-6">
          <p className="text-ivory">{lang === 'ar' ? 'عندك أعراض شبه دى؟ الكشف والدوبلر بيوضحوا الصورة.' : 'Have similar symptoms? An examination and duplex scan give a clear answer.'}</p>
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

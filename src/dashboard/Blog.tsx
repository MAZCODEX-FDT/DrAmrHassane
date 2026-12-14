import { useMemo, useState } from 'react'
import { ExternalLink, Pencil, Plus, Save, Trash2, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { byDateDesc, cairoToday, deletePost, postStatus, savePost, slugify, useBlog, type BlogPost } from '../lib/blog'
import type { Bi } from '../lib/content'
import { useLang } from '../lib/i18n'
import { Card, PageHeader, btn, btnPrimary, input, useL } from './shared'

const statusCls = {
  draft: 'bg-white/5 text-mist border-white/10',
  scheduled: 'bg-amber-400/10 text-amber-300 border-amber-400/25',
  live: 'bg-teal/15 text-teal-2 border-teal/30',
}

function BiInput({ label, value, onChange, rows }: { label: string; value: Bi; onChange: (v: Bi) => void; rows?: number }) {
  const El = rows ? 'textarea' : 'input'
  return (
    <div className="grid gap-2">
      <span className="text-xs text-mist">{label}</span>
      <div className="grid gap-2 md:grid-cols-2">
        <El dir="rtl" rows={rows} className={input} value={value.ar} placeholder="العربية" onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onChange({ ...value, ar: e.target.value })} />
        <El dir="ltr" rows={rows} className={input} value={value.en} placeholder="English" onChange={(e: React.ChangeEvent<HTMLInputElement & HTMLTextAreaElement>) => onChange({ ...value, en: e.target.value })} />
      </div>
    </div>
  )
}

const empty = (): BlogPost => ({
  slug: '',
  publishAt: cairoToday(),
  published: true,
  category: { ar: '', en: '' },
  title: { ar: '', en: '' },
  excerpt: { ar: '', en: '' },
  body: { ar: '', en: '' },
})

function Editor({ post, original, onClose, taken }: { post: BlogPost; original?: string; onClose: () => void; taken: Set<string> }) {
  const L = useL()
  const [d, setD] = useState(post)
  const up = (patch: Partial<BlogPost>) => setD({ ...d, ...patch })
  const slug = d.slug || slugify(d.title.en || d.title.ar)
  const clash = slug !== original && taken.has(slug)
  const ready = !!(d.title.ar || d.title.en) && !!d.publishAt && !clash
  return (
    <Card
      title={original ? L('تعديل مقال', 'Edit post') : L('مقال جديد', 'New post')}
      action={
        <button className={btn} onClick={onClose}>
          <X className="h-4 w-4" />
        </button>
      }
    >
      <div className="grid gap-4">
        <div className="grid gap-4 md:grid-cols-3">
          <label className="grid gap-2">
            <span className="text-xs text-mist">{L('تاريخ النشر (المقال بيظهر من اليوم ده)', 'Publish date (shown from this day)')}</span>
            <input type="date" className={input} value={d.publishAt} onChange={(e) => up({ publishAt: e.target.value })} />
          </label>
          <label className="grid gap-2">
            <span className="text-xs text-mist">{L('الرابط', 'Link (slug)')}</span>
            <input dir="ltr" className={input} value={d.slug} placeholder={slug} onChange={(e) => up({ slug: e.target.value.toLowerCase().replace(/\s+/g, '-') })} />
            {clash && <span className="text-xs text-orange-300">{L('الرابط ده مستخدم', 'This link is already used')}</span>}
          </label>
          <label className="flex items-center gap-3 self-end rounded-xl border border-white/10 px-3 py-2 text-sm text-ivory">
            <input type="checkbox" checked={d.published} onChange={(e) => up({ published: e.target.checked })} />
            {L('منشور (مش مسودة)', 'Published (not a draft)')}
          </label>
        </div>
        <label className="grid gap-2">
          <span className="text-xs text-mist">{L('صورة المقال (رابط https أو مسار زي blog/slug.webp)', 'Cover image (https link or a path like blog/slug.webp)')}</span>
          <input dir="ltr" className={input} value={d.image ?? ''} placeholder="blog/my-post.webp" onChange={(e) => up({ image: e.target.value.trim() || undefined })} />
        </label>
        <BiInput label={L('القسم', 'Category')} value={d.category} onChange={(v) => up({ category: v })} />
        <BiInput label={L('العنوان', 'Title')} value={d.title} onChange={(v) => up({ title: v })} />
        <BiInput label={L('الملخص (بيظهر في جوجل وفي القائمة)', 'Summary (shown in Google and the list)')} value={d.excerpt} onChange={(v) => up({ excerpt: v })} rows={2} />
        <BiInput label={L('النص (سطر فاضي بين كل فقرة)', 'Body (blank line between paragraphs)')} value={d.body} onChange={(v) => up({ body: v })} rows={12} />
        <div className="flex justify-end gap-2">
          <button className={btn} onClick={onClose}>
            {L('إلغاء', 'Cancel')}
          </button>
          <button
            className={`${btnPrimary} ${ready ? '' : 'opacity-50'}`}
            disabled={!ready}
            onClick={() => {
              savePost({ ...d, slug }, original)
              onClose()
            }}
          >
            <Save className="h-4 w-4" /> {L('حفظ', 'Save')}
          </button>
        </div>
      </div>
    </Card>
  )
}

export default function BlogAdmin() {
  const L = useL()
  const { lang, t } = useLang()
  const posts = useBlog()
  const [editing, setEditing] = useState<{ post: BlogPost; original?: string } | null>(null)
  const [filter, setFilter] = useState<'all' | 'live' | 'scheduled' | 'draft'>('all')
  const today = cairoToday()
  const sorted = useMemo(() => [...posts].sort(byDateDesc), [posts])
  const shown = sorted.filter((p) => filter === 'all' || postStatus(p, today) === filter)
  const count = (s: 'live' | 'scheduled' | 'draft') => posts.filter((p) => postStatus(p, today) === s).length
  const label = { live: L('ظاهر', 'Live'), scheduled: L('مجدول', 'Scheduled'), draft: L('مسودة', 'Draft') }

  return (
    <div>
      <PageHeader
        title={L('المقالات', 'Blog')}
        subtitle={L(
          'المقال المجدول بيظهر في الموقع لوحده يوم تاريخ النشر (بتوقيت القاهرة).',
          'A scheduled post appears on the site by itself on its publish date (Cairo time).',
        )}
        actions={
          <>
            <Link to="/blog" target="_blank" className={btn}>
              <ExternalLink className="h-4 w-4" /> {L('عرض المدونة', 'View blog')}
            </Link>
            <button className={btnPrimary} onClick={() => setEditing({ post: empty() })}>
              <Plus className="h-4 w-4" /> {L('مقال جديد', 'New post')}
            </button>
          </>
        }
      />

      {editing && (
        <div className="mb-6">
          <Editor key={editing.original ?? 'new'} post={editing.post} original={editing.original} taken={new Set(posts.map((p) => p.slug))} onClose={() => setEditing(null)} />
        </div>
      )}

      <div className="mb-4 flex flex-wrap gap-2">
        {(['all', 'live', 'scheduled', 'draft'] as const).map((f) => (
          <button key={f} onClick={() => setFilter(f)} className={`${btn} ${filter === f ? 'border-coral/40 text-coral-2' : ''}`}>
            {f === 'all' ? `${L('الكل', 'All')} (${posts.length})` : `${label[f]} (${count(f)})`}
          </button>
        ))}
      </div>

      <Card>
        <div className="divide-y divide-white/5">
          {shown.map((p) => {
            const st = postStatus(p, today)
            return (
              <div key={p.slug} className="flex flex-col gap-3 py-3 md:flex-row md:items-center">
                <div className="w-28 shrink-0 text-sm text-mist" dir="ltr">
                  {p.publishAt}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm text-ivory">{t(p.title) || p.title.ar || p.title.en}</div>
                  <div className="truncate text-xs text-mist">{t(p.category)}</div>
                </div>
                <span className={`inline-flex w-fit items-center rounded-full border px-2.5 py-0.5 text-xs ${statusCls[st]}`}>{label[st]}</span>
                <div className="flex gap-2">
                  <button className={btn} onClick={() => setEditing({ post: structuredClone(p), original: p.slug })} aria-label={L('تعديل', 'Edit')}>
                    <Pencil className="h-4 w-4" />
                  </button>
                  <button
                    className={btn}
                    aria-label={L('حذف', 'Delete')}
                    onClick={() => {
                      if (window.confirm(lang === 'ar' ? 'تحذف المقال ده؟' : 'Delete this post?')) deletePost(p.slug)
                    }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )
          })}
          {shown.length === 0 && <p className="py-6 text-center text-sm text-mist">{L('مفيش مقالات هنا', 'No posts here')}</p>}
        </div>
      </Card>
    </div>
  )
}

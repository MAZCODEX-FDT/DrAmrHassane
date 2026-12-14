import { useSyncExternalStore } from 'react'
import type { Bi } from './content'
import { createStore } from './store'
import { seedPosts } from '../content/blog-posts'

// Blog posts with a publish date. A post is shown on the public site only when it is
// published AND its publish date (Cairo time) has arrived, so posts can be scheduled ahead.

export type BlogPost = {
  slug: string
  publishAt: string // YYYY-MM-DD, Cairo date the post goes live
  published: boolean // false = draft, never shown
  category: Bi
  title: Bi
  excerpt: Bi
  body: Bi // paragraphs separated by a blank line
  image?: string // cover image: a path under public/ (e.g. blog/slug.webp) or a full https:// URL
}

type BlogState = { posts: BlogPost[]; removed: string[] }

// Today's date in Cairo as YYYY-MM-DD.
export function cairoToday(now: Date = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(now)
}

export function isLive(p: BlogPost, today = cairoToday()) {
  return p.published && !!p.publishAt && p.publishAt <= today
}

export function postStatus(p: BlogPost, today = cairoToday()): 'draft' | 'scheduled' | 'live' {
  if (!p.published) return 'draft'
  return p.publishAt > today ? 'scheduled' : 'live'
}

// Seed posts' images, by slug, so browsers that saved the posts before images existed still get them.
const seedImages = new Map(seedPosts.filter((p) => p.image).map((p) => [p.slug, p.image as string]))

// Full URL for a post's cover image, or undefined when it has none.
export function postImage(p: BlogPost): string | undefined {
  const src = p.image || seedImages.get(p.slug)
  if (!src) return undefined
  return /^(https?:|data:)/.test(src) ? src : `${import.meta.env.BASE_URL}${src.replace(/^\//, '')}`
}

const byDateDesc = (a: BlogPost, b: BlogPost) => b.publishAt.localeCompare(a.publishAt)

// v2 (14 Dec 2026): seed posts were re-dated so all are live. Seed posts load fresh from the code;
// posts written in the dashboard and deletions are carried over from the v1 store.
function migrateV1(): BlogState | null {
  try {
    const raw = localStorage.getItem('clinic.blog.v1')
    if (!raw) return null
    const v1 = JSON.parse(raw) as BlogState
    const seed = new Set(seedPosts.map((p) => p.slug))
    const custom = v1.posts.filter((p) => !seed.has(p.slug))
    const removed = (v1.removed ?? []).filter((s) => seed.has(s))
    return { posts: [...custom, ...structuredClone(seedPosts).filter((p) => !removed.includes(p.slug))], removed }
  } catch {
    return null
  }
}

// Saved posts win; seed posts added in later releases are merged in unless the admin deleted them.
export const blogStore = createStore<BlogState>(
  'clinic.blog.v2',
  () => migrateV1() ?? { posts: structuredClone(seedPosts), removed: [] },
  (saved, fresh) => {
    const have = new Set(saved.posts.map((p) => p.slug))
    const removed = new Set(saved.removed ?? [])
    const added = fresh.posts.filter((p) => !have.has(p.slug) && !removed.has(p.slug))
    return { posts: [...saved.posts, ...added], removed: [...removed] }
  },
)

export function useBlog() {
  return useSyncExternalStore(blogStore.subscribe, blogStore.get).posts
}

export function useLivePosts() {
  return useBlog().filter((p) => isLive(p)).sort(byDateDesc)
}

export function savePost(post: BlogPost, originalSlug?: string) {
  blogStore.set((s) => {
    const key = originalSlug ?? post.slug
    const exists = s.posts.some((p) => p.slug === key)
    const posts = exists ? s.posts.map((p) => (p.slug === key ? post : p)) : [post, ...s.posts]
    return { ...s, posts }
  })
}

export function deletePost(slug: string) {
  blogStore.set((s) => ({ posts: s.posts.filter((p) => p.slug !== slug), removed: [...new Set([...s.removed, slug])] }))
}

export function slugify(text: string) {
  const s = text
    .toLowerCase()
    .replace(/[^a-z0-9؀-ۿ]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return s || `post-${Date.now().toString(36)}`
}

export { byDateDesc }

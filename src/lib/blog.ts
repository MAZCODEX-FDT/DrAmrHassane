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

const byDateDesc = (a: BlogPost, b: BlogPost) => b.publishAt.localeCompare(a.publishAt)

// Saved posts win; seed posts added in later releases are merged in unless the admin deleted them.
export const blogStore = createStore<BlogState>(
  'clinic.blog.v1',
  () => ({ posts: structuredClone(seedPosts), removed: [] }),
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

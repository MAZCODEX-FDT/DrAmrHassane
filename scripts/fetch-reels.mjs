// Fetches the clinic's latest Instagram reels at build time and writes them to
// public/reels/reels.json, with each cover image downloaded next to it
// (Instagram's own image links expire after a few days, so we never hotlink them).
//
// Sources, in order of preference (set them as GitHub repository secrets):
//   INSTAGRAM_FEED_URL      a Behold.so JSON feed, e.g. https://feeds.behold.so/abc123
//   INSTAGRAM_ACCESS_TOKEN  a long-lived token from the Instagram API with Instagram Login
// With neither set, or if the request fails, the script writes nothing and the
// website shows its built-in placeholder cards. It never fails the build.
//
// Optional: REELS_LIMIT (default 6).
import { mkdir, rm, writeFile } from 'node:fs/promises'
import { join } from 'node:path'

const OUT_DIR = join(process.cwd(), 'public', 'reels')
const LIMIT = Number(process.env.REELS_LIMIT) || 6
const GRAPH = 'https://graph.instagram.com'

/** @typedef {{ id: string, permalink: string, caption: string, timestamp: string, cover: string, isReel: boolean }} Raw */

async function getJson(url) {
  const res = await fetch(url, { headers: { accept: 'application/json' } })
  if (!res.ok) throw new Error(`${res.status} ${res.statusText} from ${new URL(url).host}`)
  return res.json()
}

/** Behold.so JSON feed */
async function fromBehold(url) {
  const data = await getJson(url)
  /** @type {Raw[]} */
  const posts = (data.posts ?? [])
    .filter((p) => p.mediaType === 'VIDEO')
    .map((p) => ({
      id: String(p.id),
      permalink: p.permalink,
      caption: p.prunedCaption ?? p.caption ?? '',
      timestamp: p.timestamp,
      cover: p.sizes?.medium?.mediaUrl || p.thumbnailUrl,
      isReel: p.isReel !== false,
    }))
  return { username: data.username ?? '', posts }
}

/** Instagram API with Instagram Login (graph.instagram.com) */
async function fromGraph(token) {
  // Push the token's 60-day expiry forward on every build. Instagram only allows
  // this once the token is 24 hours old, so a failure here is not fatal.
  try {
    await getJson(`${GRAPH}/refresh_access_token?grant_type=ig_refresh_token&access_token=${encodeURIComponent(token)}`)
  } catch (e) {
    console.warn(`[reels] token refresh skipped: ${e.message}`)
  }
  const me = await getJson(`${GRAPH}/me?fields=username&access_token=${encodeURIComponent(token)}`)
  const fields = 'id,caption,media_type,media_product_type,thumbnail_url,permalink,timestamp'
  const media = await getJson(`${GRAPH}/me/media?fields=${fields}&limit=50&access_token=${encodeURIComponent(token)}`)
  /** @type {Raw[]} */
  const posts = (media.data ?? [])
    .filter((m) => m.media_type === 'VIDEO')
    .map((m) => ({
      id: String(m.id),
      permalink: m.permalink,
      caption: m.caption ?? '',
      timestamp: m.timestamp,
      cover: m.thumbnail_url,
      isReel: m.media_product_type === 'REELS',
    }))
  return { username: me.username ?? '', posts }
}

function cleanCaption(text) {
  return text
    .replace(/(^|\s)#[\p{L}\p{N}_]+/gu, ' ') // hashtags
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 160)
}

async function main() {
  const feedUrl = process.env.INSTAGRAM_FEED_URL?.trim()
  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim()
  if (!feedUrl && !token) {
    console.log('[reels] no INSTAGRAM_FEED_URL or INSTAGRAM_ACCESS_TOKEN set; the site keeps its placeholder reels')
    return
  }

  const { username, posts } = feedUrl ? await fromBehold(feedUrl) : await fromGraph(token)
  const reels = posts.filter((p) => p.isReel)
  const picked = (reels.length ? reels : posts).filter((p) => p.cover && p.permalink).slice(0, LIMIT)
  if (!picked.length) {
    console.log('[reels] the account has no video posts yet; keeping the placeholder')
    return
  }

  await rm(OUT_DIR, { recursive: true, force: true })
  await mkdir(OUT_DIR, { recursive: true })
  const items = []
  for (const p of picked) {
    try {
      const res = await fetch(p.cover)
      if (!res.ok) throw new Error(String(res.status))
      const file = `${p.id.replace(/[^\w-]/g, '')}.jpg`
      await writeFile(join(OUT_DIR, file), Buffer.from(await res.arrayBuffer()))
      items.push({ id: p.id, permalink: p.permalink, caption: cleanCaption(p.caption), timestamp: p.timestamp, cover: `reels/${file}` })
    } catch (e) {
      console.warn(`[reels] skipped ${p.id}: cover download failed (${e.message})`)
    }
  }
  if (!items.length) return
  const out = { username, updatedAt: new Date().toISOString(), items }
  await writeFile(join(OUT_DIR, 'reels.json'), JSON.stringify(out, null, 2))
  console.log(`[reels] saved ${items.length} reels from @${username || 'instagram'}`)
}

main().catch((e) => {
  // Never break the deploy because Instagram had a bad moment.
  console.warn(`[reels] fetch failed, keeping the placeholder: ${e.message}`)
})

import type { SocialId } from '../lib/content'
import { InstagramIcon } from './Reels'

type IconProps = { className?: string }

function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M14 21.5v-8h2.7l.5-3.3H14V8.1c0-1 .4-1.7 1.8-1.7h1.6V3.5c-.4-.1-1.3-.2-2.3-.2-2.6 0-4.3 1.6-4.3 4.4v2.5H8v3.3h2.8v8z" />
    </svg>
  )
}

function TikTokIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.2 2.5c.3 2.4 1.7 3.9 4 4.1v3.1c-1.5.1-2.8-.4-4-1.2v6.3c0 4.4-3.1 6.9-6.4 6.7-3.3-.2-5.9-2.9-5.7-6.3.2-3.5 3.2-6 6.7-5.6v3.3c-1.7-.4-3.3.6-3.4 2.3-.1 1.6 1.1 2.9 2.6 2.9 1.8 0 2.9-1.2 2.9-3.2V2.5z" />
    </svg>
  )
}

function YouTubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path fillRule="evenodd" d="M5 5h14a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3m5 3.8v6.4l5.5-3.2z" />
    </svg>
  )
}

export const socialNetworks: { id: SocialId; label: string; Icon: (p: IconProps) => React.ReactNode }[] = [
  { id: 'facebook', label: 'Facebook', Icon: FacebookIcon },
  { id: 'instagram', label: 'Instagram', Icon: InstagramIcon },
  { id: 'tiktok', label: 'TikTok', Icon: TikTokIcon },
  { id: 'youtube', label: 'YouTube', Icon: YouTubeIcon },
]

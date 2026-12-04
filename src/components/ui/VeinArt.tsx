// Abstract line art used in place of photography until real clinic photos arrive.
const palettes = {
  laser: ['#c9a96e', '#5ed1c1'],
  foam: ['#5ed1c1', '#9fe8dc'],
  spider: ['#d68a8a', '#c9a96e'],
  diabetic: ['#7fb3ff', '#5ed1c1'],
  arterial: ['#e07a6a', '#c9a96e'],
} as const

export default function VeinArt({ variant, className = '' }: { variant: keyof typeof palettes | string; className?: string }) {
  const [a, b] = palettes[variant as keyof typeof palettes] ?? palettes.laser
  const id = `va-${variant}`
  const paths: Record<string, string[]> = {
    laser: ['M200 0 C 180 120, 240 220, 200 340 S 150 520, 210 700', 'M200 0 C 200 200, 200 500, 200 700'],
    foam: ['M120 0 C 180 100, 90 200, 170 300 S 260 420, 180 560 S 120 640, 160 700', 'M260 0 C 220 140, 300 260, 240 380 S 200 560, 270 700'],
    spider: ['M200 350 L 120 250 L 90 150', 'M200 350 L 280 230 L 330 180', 'M200 350 L 150 470 L 100 520', 'M200 350 L 260 480 L 310 560', 'M120 250 L 60 260', 'M280 230 L 300 120', 'M150 470 L 200 560'],
    diabetic: ['M80 600 C 140 520, 260 520, 320 600', 'M200 0 C 190 200, 210 380, 200 560', 'M150 120 C 180 260, 220 300, 250 450'],
    arterial: ['M200 0 C 260 160, 140 300, 200 440 S 260 600, 200 700', 'M200 440 C 140 520, 120 600, 90 700'],
  }
  const list = paths[variant] ?? paths.laser
  return (
    <svg viewBox="0 0 400 700" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`${id}-g`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={a} stopOpacity="0" />
          <stop offset="0.5" stopColor={a} />
          <stop offset="1" stopColor={b} stopOpacity="0.2" />
        </linearGradient>
        <radialGradient id={`${id}-r`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stopColor={a} stopOpacity="0.28" />
          <stop offset="1" stopColor="#070d18" stopOpacity="0" />
        </radialGradient>
        <filter id={`${id}-f`}>
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>
      <rect width="400" height="700" fill={`url(#${id}-r)`} />
      {list.map((d, i) => (
        <g key={i}>
          <path d={d} fill="none" stroke={a} strokeWidth={i === 0 ? 14 : 8} opacity="0.25" filter={`url(#${id}-f)`} />
          <path d={d} fill="none" stroke={`url(#${id}-g)`} strokeWidth={i === 0 ? 2.5 : 1.4} strokeLinecap="round" />
        </g>
      ))}
      {Array.from({ length: 26 }).map((_, i) => (
        <circle key={i} cx={(i * 97) % 400} cy={(i * 173) % 700} r={(i % 3) + 0.6} fill={b} opacity={0.15 + (i % 4) * 0.08} />
      ))}
    </svg>
  )
}

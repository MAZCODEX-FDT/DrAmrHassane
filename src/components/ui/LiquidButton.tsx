import type { AnchorHTMLAttributes, ReactNode } from 'react'

// Inspired by 21st.dev "Liquid Glass Button": frosted glass with an SVG displacement edge.
export default function LiquidButton({
  children,
  variant = 'solid',
  className = '',
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode; variant?: 'solid' | 'glass' }) {
  const base =
    'group relative isolate inline-flex items-center justify-center gap-3 overflow-hidden rounded-full px-7 py-4 text-[15px] font-semibold tracking-wide transition duration-300 hover:scale-[1.03] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent'
  const look =
    variant === 'solid'
      ? 'text-white bg-navy hover:bg-teal shadow-[0_14px_40px_-12px_rgba(22,45,84,0.75)]'
      : 'text-ivory border border-fg/15 shadow-[0_0_6px_rgba(0,0,0,0.03),0_2px_6px_rgba(0,0,0,0.08),inset_3px_3px_0.5px_-3px_rgba(255,255,255,0.5),inset_-3px_-3px_0.5px_-3px_rgba(255,255,255,0.4),inset_1px_1px_1px_-0.5px_rgba(255,255,255,0.4),inset_-1px_-1px_1px_-0.5px_rgba(255,255,255,0.4),inset_0_0_6px_6px_rgba(255,255,255,0.06),0_0_12px_rgba(0,0,0,0.15)]'
  return (
    <a className={`${base} ${look} ${className}`} {...rest}>
      {variant === 'glass' && (
        <span className="absolute inset-0 -z-10 rounded-full" style={{ backdropFilter: 'url("#liquid-glass") blur(6px)', WebkitBackdropFilter: 'blur(6px)', background: 'rgba(255,255,255,0.04)' }} />
      )}
      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-fg/40 opacity-0 blur-md transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
      <span className="relative z-10 flex items-center gap-3">{children}</span>
    </a>
  )
}

export function LiquidGlassFilter() {
  return (
    <svg className="hidden" aria-hidden="true">
      <defs>
        <filter id="liquid-glass" x="0%" y="0%" width="100%" height="100%" colorInterpolationFilters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence" />
          <feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise" />
          <feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced" />
          <feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur" />
          <feComposite in="finalBlur" in2="finalBlur" operator="over" />
        </filter>
      </defs>
    </svg>
  )
}

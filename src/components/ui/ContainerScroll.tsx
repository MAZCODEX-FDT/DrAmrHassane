import { useRef, type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../../lib/smooth'

// Inspired by the "Container Scroll Animation" component on 21st.dev:
// a tilted 3D card that straightens and settles as the section scrolls into view.
export default function ContainerScroll({ header, children }: { header: ReactNode; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const isMobile = window.innerWidth < 768
        const tl = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'center 45%', scrub: 0.6 },
        })
        tl.fromTo('.cs-card', { rotateX: 24, scale: isMobile ? 0.85 : 1.06, y: 40 }, { rotateX: 0, scale: isMobile ? 0.95 : 1, y: 0, ease: 'none' }, 0)
        tl.fromTo('.cs-header', { y: 0 }, { y: -70, ease: 'none' }, 0)
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="relative flex flex-col items-center py-16 md:py-28" style={{ perspective: '1100px' }}>
      <div className="cs-header mx-auto max-w-3xl text-center">{header}</div>
      <div
        className="cs-card relative mx-auto -mt-4 w-full max-w-5xl rounded-[30px] border border-white/10 bg-gradient-to-b from-white/[0.08] to-white/[0.02] p-2 shadow-[0_0_#0000004d,0_9px_20px_#0000004a,0_37px_37px_#00000042,0_84px_50px_#00000026,0_149px_60px_#0000000a] md:p-4"
        style={{ transformStyle: 'preserve-3d', transformOrigin: 'center top' }}
      >
        <div className="h-full w-full overflow-hidden rounded-[22px] bg-ink-2">{children}</div>
      </div>
    </div>
  )
}

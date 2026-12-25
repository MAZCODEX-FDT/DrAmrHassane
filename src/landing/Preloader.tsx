import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap, getLenis } from '../lib/smooth'
import { useLang } from '../lib/i18n'
import { useContent } from '../lib/store'

/*
 * Opening animation: the brand's red circles sweep in from the corners, one of them travels to the
 * centre and closes into the red arc of the logo's S, the S line flows out of it, and the view pulls
 * back while the rest of the logo rises into place.
 *
 * The logo is the official English artwork (public/logo/intro-en.png). Every number below is in
 * that file's pixels, so replacing the file means measuring these again.
 */
const LOGO = { w: 1361, h: 350 }
/** The red arc of the S as a stroked circle; angles in degrees, clockwise from 3 o'clock. */
const ARC = { cx: 1002, cy: 34.5, r: 28.4, stroke: 12.5, from: -118, sweep: 119 }
/** The joined double S (with its arc) in the artwork, and its centre line drawn both ways from beside the arc. */
const S_BOX = { x: 903, y: 0, w: 143, h: 125 }
const S_STROKE = 12.8
const S_LINES = [
  'M971.3 31.2C968.5 25.6 966.9 18.6 962.7 14.5C958.4 10.4 951.7 7.2 945.9 6.5C940.1 5.8 932.6 7.2 927.6 10.3C922.7 13.3 917.5 19.2 916.1 24.7C914.6 30.1 915.8 37.9 918.7 42.8C921.7 47.7 928.1 51.2 933.6 54.1C939.1 57.0 946.0 57.5 951.6 60.2C957.2 62.9 963.6 65.7 967.4 70.2C971.1 74.8 974.0 81.8 974.0 87.5C974.0 93.3 971.2 100.5 967.4 104.8C963.5 109.2 956.9 112.7 951.1 113.8C945.3 114.9 937.9 114.0 932.6 111.5C927.3 108.9 922.1 103.7 919.3 98.4C916.6 93.2 917.3 86.2 916.3 80.0',
  'M970.3 28.9L971.3 31.2C973.5 35.0 975.1 39.2 977.8 42.5C980.6 45.8 984.2 48.6 987.9 50.9C991.5 53.2 995.7 54.7 999.8 56.3C1003.8 58.0 1008.2 58.9 1012.2 60.5C1016.2 62.2 1020.5 63.8 1023.9 66.4C1027.3 69.0 1030.6 72.4 1032.6 76.1C1034.5 79.8 1035.7 84.5 1035.5 88.7C1035.4 92.8 1033.8 97.5 1031.6 101.0C1029.4 104.6 1025.9 107.8 1022.2 110.0C1018.6 112.2 1014.1 113.7 1009.9 114.3C1005.7 114.8 1001.1 114.3 996.9 113.3C992.7 112.3 988.8 110.0 984.8 108.4',
]
/** Trims the two ends of the drawn line to the angles they are cut at in the artwork. */
const S_TRIM = '900,-5 1050,-5 1050,130 984,130 984.5,114.7 993.4,103 990,100.5 981,100.5 981.5,130 900,130 900,80.6 923.5,80.6 923.5,76 900,76'
/** [x, width] of each remaining piece of the name, nearest to the S first. "DR." always comes last. */
const LETTERS = [
  [1046, 117.5],
  [787.5, 115.5],
  [1163.5, 113.5],
  [659, 128.5],
  [1277, 84],
  [516.5, 142.5],
  [422, 94.5],
  [286, 136],
  [162, 124],
  [0, 162],
]
/** [y, height] of the three credential lines. */
const CREDENTIALS = [
  [130, 91],
  [221, 67],
  [288, 62],
]

type Ring = { x: number; y: number; r: number; stroke: number; from: number; sweep: number }

function drawRing(el: SVGCircleElement, { x, y, r, stroke, from, sweep }: Ring) {
  el.setAttribute('r', String(r))
  el.setAttribute('stroke-width', String(stroke))
  el.setAttribute('stroke-dasharray', `${sweep} 360`)
  el.setAttribute('transform', `translate(${x} ${y}) rotate(${from})`)
  el.setAttribute('visibility', sweep > 0.1 ? 'visible' : 'hidden')
}

export function Preloader({ onDone }: { onDone: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const { t } = useLang()
  const content = useContent()
  const src = `${import.meta.env.BASE_URL}logo/intro-en.png`

  useGSAP(
    () => {
      getLenis()?.stop()
      const panel = root.current!
      const frame = panel.querySelector<HTMLDivElement>('.pl-frame')!
      const logo = panel.querySelector<SVGSVGElement>('.pl-logo')!
      const drawnS = panel.querySelector<SVGGElement>('.pl-drawn-s')!
      const [cornerRing, arcRing] = panel.querySelectorAll<SVGCircleElement>('.pl-ring')
      const finish = () => {
        getLenis()?.start()
        onDone()
      }
      const tl = gsap.timeline({ paused: true, onComplete: finish })

      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.set('.pl-s', { autoAlpha: 1 })
        tl.from(logo, { opacity: 0, duration: 0.4 }).to(panel, { opacity: 0, duration: 0.4 }, '+=1')
      } else {
        // 0..1 progress values; positions are worked out per frame so a resize or rotation stays aligned.
        const corner = { from: -30, sweep: 0 }
        const arc = { from: 150, sweep: 0, x: 0, y: 0, zoom: 0 }
        const camera = { pull: 0 }
        const mix = gsap.utils.interpolate
        const draw = () => {
          const { innerWidth: w, innerHeight: h } = window
          const size = Math.min(w * 0.44, h * 0.4)
          const stroke = (size * ARC.stroke) / ARC.r
          drawRing(cornerRing, { x: -size * 0.3, y: -size * 0.3, r: size, stroke, ...corner })

          // The view starts close up on the S and pulls back to the logo's place in the layout.
          const home = frame.getBoundingClientRect()
          const near = Math.min((w * 0.62) / S_BOX.w, (h * 0.42) / S_BOX.h)
          const far = home.width / LOGO.w
          const k = near * Math.pow(far / near, camera.pull)
          // Tie the pan to the zoom, so the S glides to its place in a straight line.
          const pan = (near - k) / (near - far)
          const sx = S_BOX.x + S_BOX.w / 2
          const sy = S_BOX.y + S_BOX.h / 2
          const left = mix(w / 2, home.left + sx * far, pan) - sx * k
          const top = mix(h / 2, home.top + sy * far, pan) - sy * k
          gsap.set(logo, { x: left - home.left, y: top - home.top, scale: k / far, transformOrigin: '0 0' })
          drawnS.setAttribute('transform', `translate(${left} ${top}) scale(${k})`)

          const scale = Math.pow((ARC.r * k) / size, arc.zoom)
          drawRing(arcRing, {
            x: mix(w - size * 0.3, left + ARC.cx * k, arc.x),
            y: mix(h, top + ARC.cy * k, arc.y),
            r: size * scale,
            stroke: stroke * scale,
            from: arc.from,
            sweep: arc.sweep,
          })
        }
        draw()

        const land = 1.6
        const pull = 2.1
        const settled = pull + 0.95
        tl.to({}, { duration: settled, onUpdate: draw }, 0)
          .to(corner, { sweep: 150, duration: 0.75, ease: 'sine.inOut' }, 0)
          .to(arc, { sweep: 360, duration: 0.85, ease: 'sine.inOut' }, 0.05)
          .to(corner, { from: 120, sweep: 0, duration: 0.6, ease: 'power2.inOut' }, 0.7)
          // The circle travels to the centre while it closes down to the logo's own arc.
          .to(arc, { x: 1, duration: 0.9, ease: 'power2.inOut' }, land - 0.9)
          .to(arc, { y: 1, zoom: 1, duration: 0.9, ease: 'power3.inOut' }, land - 0.9)
          .to(arc, { from: 360 + ARC.from, sweep: ARC.sweep, duration: 0.75, ease: 'power2.inOut' }, land - 0.75)
          .fromTo('.pl-line', { strokeDashoffset: 1000 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, land - 0.15)
          .to(camera, { pull: 1, duration: 0.95, ease: 'power3.inOut' }, pull)
          .fromTo('.pl-letter', { y: 125 }, { y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.04 }, pull + 0.4)
          .fromTo('.pl-credential', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.09 }, pull + 0.95)
          // The drawn S and circle now sit exactly on the artwork's own, so hand over to it.
          .set('.pl-s', { autoAlpha: 1 }, settled)
          .set('.pl-drawn', { autoAlpha: 0 }, settled + 0.05)
          .set(logo, { clearProps: 'transform' }, settled + 0.05)
          .addLabel('complete', pull + 1.8)
          .to(logo, { opacity: 0, duration: 0.4, ease: 'power2.in' }, 'complete+=0.6')
          .to(panel, { yPercent: -100, duration: 0.8, ease: 'expo.inOut' }, '-=0.2')
      }

      // Start once the artwork is ready, but never hold the page back for a slow or missing file.
      let started = false
      const start = () => {
        if (started) return
        started = true
        tl.play()
      }
      const image = new Image()
      image.src = src
      image.decode().then(start, start)
      const fallback = window.setTimeout(start, 1500)
      return () => {
        started = true
        window.clearTimeout(fallback)
      }
    },
    { scope: root },
  )

  const artwork = <image href={src} width={LOGO.w} height={LOGO.h} />

  return (
    <div ref={root} className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-ink">
      <div className="pl-frame w-[min(80vw,460px)]" style={{ aspectRatio: `${LOGO.w} / ${LOGO.h}` }}>
        <svg role="img" aria-label={t(content.doctorName)} viewBox={`0 0 ${LOGO.w} ${LOGO.h}`} className="pl-logo block h-full w-full overflow-visible">
          <defs>
            <clipPath id="pl-s-clip">
              <rect x={S_BOX.x} y={S_BOX.y} width={S_BOX.w} height={S_BOX.h} />
            </clipPath>
            {LETTERS.map(([x, w], i) => (
              <clipPath key={x} id={`pl-letter-${i}`}>
                <rect x={x} y={0} width={w} height={S_BOX.h} />
              </clipPath>
            ))}
            {CREDENTIALS.map(([y, h], i) => (
              <clipPath key={y} id={`pl-credential-${i}`}>
                <rect x={0} y={y} width={LOGO.w} height={h} />
              </clipPath>
            ))}
          </defs>
          <g className="pl-s invisible" clipPath="url(#pl-s-clip)">
            {artwork}
          </g>
          {LETTERS.map(([x], i) => (
            <g key={x} clipPath={`url(#pl-letter-${i})`}>
              <g className="pl-letter">{artwork}</g>
            </g>
          ))}
          {CREDENTIALS.map(([y], i) => (
            <g key={y} className="pl-credential">
              <g clipPath={`url(#pl-credential-${i})`}>{artwork}</g>
            </g>
          ))}
        </svg>
      </div>
      <svg aria-hidden="true" className="pl-drawn pointer-events-none absolute inset-0 h-full w-full">
        <clipPath id="pl-s-trim">
          <polygon points={S_TRIM} />
        </clipPath>
        <g className="pl-drawn-s">
          <g clipPath="url(#pl-s-trim)">
            {S_LINES.map((d) => (
              <path key={d} className="pl-line" d={d} pathLength={1000} fill="none" stroke="#162D54" strokeWidth={S_STROKE} strokeDasharray="1000 2000" strokeDashoffset={1000} />
            ))}
          </g>
        </g>
        <circle className="pl-ring" pathLength={360} fill="none" stroke="#E20505" visibility="hidden" />
        <circle className="pl-ring" pathLength={360} fill="none" stroke="#E20505" visibility="hidden" />
      </svg>
    </div>
  )
}

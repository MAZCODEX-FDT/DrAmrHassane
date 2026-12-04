import { useEffect, useState } from 'react'
import { startAnalytics } from '../lib/analytics'
import { SmoothScroll } from '../lib/smooth'
import { Nav, Preloader, StickyCTA, WhatsAppFab } from './Chrome'
import Hero from './Hero'
import { Compare, Concern, Doctor, Experience, Faq, Footer, Journey, Location, Marquee, PlanShowcase, Reels, Treatments } from './Sections'
import Booking from './Booking'
import { LiquidGlassFilter } from '../components/ui/LiquidButton'

export default function Landing() {
  const [ready, setReady] = useState(() => sessionStorage.getItem('clinic.intro') === '1')
  // analytics only on the public page, never in the dashboard
  useEffect(() => startAnalytics(), [])
  return (
    <SmoothScroll>
      <div className="grain relative overflow-x-clip">
        <LiquidGlassFilter />
        {!ready && (
          <Preloader
            onDone={() => {
              try {
                sessionStorage.setItem('clinic.intro', '1')
              } catch {
                /* ignore */
              }
              setReady(true)
            }}
          />
        )}
        <Nav />
        <main>
          <Hero ready={ready} />
          <Marquee />
          <Concern />
          <Treatments />
          <Journey />
          <PlanShowcase />
          <Compare />
          <Experience />
          <Doctor />
          <Reels />
          <Faq />
          <Booking />
          <Location />
        </main>
        <Footer />
        <StickyCTA />
        <WhatsAppFab />
      </div>
    </SmoothScroll>
  )
}

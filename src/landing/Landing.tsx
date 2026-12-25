import { useEffect, useState } from 'react'
import { startAnalytics } from '../lib/analytics'
import { SmoothScroll, scrollToId } from '../lib/smooth'
import { Nav, StickyCTA, WhatsAppFab } from './Chrome'
import { Preloader } from './Preloader'
import Hero from './Hero'
import AboutDoctor from './AboutDoctor'
import { Compare, Concern, Experience, Faq, Footer, Journey, Location, Marquee, PlanShowcase, Treatments } from './Sections'
import Booking from './Booking'
import { Reels } from './Reels'
import { LiquidGlassFilter } from '../components/ui/LiquidButton'

export default function Landing() {
  const [ready, setReady] = useState(() => sessionStorage.getItem('clinic.intro') === '1')
  // analytics only on the public page, never in the dashboard
  useEffect(() => startAnalytics(), [])
  // Links such as /#booking from the blog pages scroll to their section once the page is ready.
  useEffect(() => {
    const id = window.location.hash.slice(1)
    if (!ready || !id) return
    const timer = setTimeout(() => scrollToId(id), 400)
    return () => clearTimeout(timer)
  }, [ready])
  return (
    <SmoothScroll>
      <div className="grain theme-light relative overflow-x-clip bg-ink">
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
          <AboutDoctor />
          <Marquee />
          <Concern />
          <div className="theme-dark bg-ink">
            <Treatments />
          </div>
          <Journey />
          <PlanShowcase />
          <Compare />
          <div className="theme-dark surface-teal">
            <Experience />
          </div>
          <Reels />
          <Faq />
          <div className="theme-dark bg-ink">
            <Booking />
          </div>
          <div className="pt-16 md:pt-24">
            <Location />
          </div>
        </main>
        <div className="theme-dark bg-ink">
          <Footer />
        </div>
        <StickyCTA />
        <WhatsAppFab />
      </div>
    </SmoothScroll>
  )
}

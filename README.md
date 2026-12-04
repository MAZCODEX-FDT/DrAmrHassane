# Dr. Amr Hassane · Vascular & Vein Clinic

Premium, Arabic-first (RTL) landing page with an English toggle, plus a full clinic dashboard.
Built for Dr. Amr Hassane's vascular clinic at Eterna Healthcare City, Mivida (New Cairo).

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- GSAP + ScrollTrigger (`@gsap/react` `useGSAP`) for scroll animation
- Lenis smooth scroll, driven by the GSAP ticker
- React Bits components (copied as source in `src/components/reactbits`): Aurora, BlurText, ShinyText, GradientText, CountUp, Magnet, SpotlightCard, FadeContent
- Components modelled on popular 21st.dev community patterns (`src/components/ui`): Container Scroll Animation, Interactive Image Accordion, Text Rotate, Liquid Glass Button, Logo marquee, collapsible Sidebar
- Recharts for dashboard charts, Motion for UI transitions

## Run

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

- Landing page: `/`
- Dashboard: `/admin` (demo passcode: `clinic2026`)

## Landing page sections

Preloader · Hero (Aurora, rotating headline, count-up figures) · Treatments marquee · "Is it serious?" scroll-reveal ·
Treatments accordion · Pinned 4-step visit journey · Written-plan 3D scroll showcase · Laser vs foam · The experience bento ·
Doctor · Reels · FAQ · Booking form (saves a lead and opens WhatsApp) · Location & hours.

Arabic copy is reused from the WE5 landing page draft. Brand palette: Deep Teal `#195A5F`, Care Teal `#12B8B0`, Coral `#D97F6C`, Warm White `#F3EDE6`, with the teal cross logo mark.

## Dashboard

- **Overview**: KPIs, 30-day leads vs bookings chart, lead sources, conversion funnel, upcoming appointments
- **Bookings & leads**: filter by status/source, search, detail drawer (status, appointment, notes, WhatsApp reply), add lead, CSV export
- **Schedule**: weekly view of clinic evenings (Tue / Fri / Sat)
- **Site content**: bilingual editor for every text on the landing page; saving updates the site immediately
- **Analytics**: traffic, ad spend, cost per lead, booking rate per source (sample data until Meta/Google are connected)
- **Settings**: clear/restore demo data, launch checklist

## Before going live

1. **Data is stored in the browser only (localStorage).** Connect a real database (e.g. Supabase or Firebase) before taking real patient requests.
2. **The dashboard passcode is a demo gate, not security.** Replace with real authentication.
3. Replace placeholders in `[brackets]` from the dashboard Content page: WhatsApp number, doctor title, hours, map, photos, Reels.
4. The logo mark (`Monogram` in `src/landing/Chrome.tsx`, `public/favicon.svg`) is redrawn from the brand board; swap in the official SVG when available.
5. Clear the demo leads from Settings.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it to GitHub Pages
(`https://mazcodex-fdt.github.io/DrAmrHassane/`). In the repo's **Settings → Pages**, the source must be **GitHub Actions**.

## Analytics

Google Analytics 4 and the Meta Pixel load only when their IDs are set at build time:
`VITE_GA4_ID` and `VITE_META_PIXEL_ID` (copy `.env.example` to `.env.local`, or add them as
repository variables for the GitHub build). Empty means off. WhatsApp and phone clicks and the
booking form are reported as leads. The dashboard (`/admin`) never loads them.

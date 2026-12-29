# Dr. Amro Hassane · Vascular & Vein Clinic

Premium, Arabic-first (RTL) landing page with an English toggle, plus a full clinic dashboard.
Built for Dr. Amro Hassane's vascular clinic at Boutique Clinics, Eterna Healthcare City, 90 Avenue, Mivida (New Cairo). Domain: dramrohassane.com.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- GSAP + ScrollTrigger (`@gsap/react` `useGSAP`) for scroll animation
- Lenis smooth scroll, driven by the GSAP ticker
- React Bits components (copied as source in `src/components/reactbits`): BlurText, ShinyText, CountUp, Magnet, SpotlightCard, FadeContent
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

Preloader · Hero (rotating headline, count-up figures) · Treatments marquee · "Is it serious?" scroll-reveal ·
Treatments accordion · 4-step visit journey · Written-plan 3D scroll showcase · Laser vs foam · The experience bento ·
Doctor · Reels · FAQ · Booking form (sends the request to the clinic WhatsApp as a ready message; nothing is stored) · Location & hours.

Arabic copy is reused from the WE5 landing page draft. Brand palette (doctor's identity file): Navy `#162D54` (hero colour), Teal `#087A7A`, Light Aqua `#A5E2E5`, Cream `#F7F4DC`, Red `#E20505` (small touches only). Solid colours, no gradients. Fonts: IBM Plex Sans Arabic, and Helvetica Neue with Inter as the fallback where the device lacks it. Use the full official logo (Arabic one on the Arabic site), never the red "DR." alone.

## Dashboard

- **Site content**: bilingual editor for every text on the landing page (edits are saved in the editing browser only until published in code)
- **Settings**: launch checklist

## Before going live

1. The clinic number is set in `src/lib/content.ts` (`whatsapp` and `phoneDisplay`) and in the structured data in `index.html`. Change it in both; dashboard edits only live in the editing browser.
2. **The dashboard passcode is a demo gate, not security.** Replace with real authentication.
3. Replace placeholders in `[brackets]`: doctor title, hours, map, photos, Reels.
4. The logo mark (`Monogram` in `src/landing/Chrome.tsx`, `public/favicon.svg`) is redrawn from the brand board; swap in the official SVG when available.

## Deploy (GitHub Pages)

`.github/workflows/deploy.yml` builds the site on every push to `main` and publishes it to GitHub Pages
(`https://mazcodex-fdt.github.io/DrAmrHassane/`). In the repo's **Settings → Pages**, the source must be **GitHub Actions**.

## Deploy (Bluehost, dramrohassane.com)

The "Bluehost package" workflow builds the site for its own domain on every push to `main` and keeps it as the
run's `site` artifact (with the hidden `.htaccess`). Unzip it into the domain's folder on the server
(`~/dramrohassane.com`). The site is static: no database. Unlike GitHub Pages this last step is not automatic.

## Analytics

Google Analytics 4 loads only when `VITE_GA4_ID` is set at build time (copy `.env.example` to
`.env.local`, or add it as a repository variable for the GitHub build). The Meta Pixel is the
clinic's own one, built in; `VITE_META_PIXEL_ID` replaces it. The Pixel sends page views and
nothing else. WhatsApp and phone clicks and the booking form are reported to Google only. The
dashboard (`/admin`) never loads either.

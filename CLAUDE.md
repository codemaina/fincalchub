# FinCalcHub — CLAUDE.md
# Pure static financial tools site — no auth, no DB, no payments
# AdSense monetization only

Read this file completely before writing any code.
Use context7 to check latest official docs before implementing any library.
Use sequential-thinking to plan all steps before coding.

---

## === SERVICE DEFINITION ===
- Product: FinCalcHub
- Type: Static financial calculator and dashboard site
- Purpose: Economic indicators dashboard + dividend tracker + currency calculator + compound interest calculator
- GitHub: https://github.com/codemaina/fincalchub.git
- Target: Investors, finance students, professionals (US + global)
- Monetization: Google AdSense ONLY
- Admin: NO admin menu needed
- NO login, NO DB, NO Paddle, NO auth

---

## === TECH STACK ===
- Framework: Next.js 15 App Router, TypeScript strict mode
- Styling: Tailwind CSS v4
- Auth: NONE
- Database: NONE
- Payments: NONE
- Charts: Recharts
- i18n: next-intl (7 languages: en, fr, es, de, pt, zh, ja)
- Deployment: Vercel
- Monetization: Google AdSense

---

## === CONNECTED APIs ===
- FRED API (free, economic indicators — GDP, inflation, interest rates, unemployment)
  Base URL: https://fred.stlouisfed.org/graph/fredgraph.csv
  API Key: FRED_API_KEY in .env.local
- Yahoo Finance API (free, dividend stock data)
  Use via yahoo-finance2 npm package (no API key needed)
- ExchangeRate-API (free 1500 requests/month, 180 currencies)
  Base URL: https://v6.exchangerate-api.com/v6/{API_KEY}/latest/{base}
  API Key: EXCHANGE_RATE_API_KEY in .env.local
- Compound interest: pure calculation logic (no API needed)

---

## === BENCHMARK ===
- Primary: https://www.omnicalculator.com/finance
- Crawl benchmark and match:
  - Full navigation structure (NOT just About + Pricing — real tool categories)
  - Landing page sections
  - Calculator UI patterns
  - Chart styles
  - Color scheme adaptation

---

## === PAGES (all Static or ISR) ===
- / — Landing page (hero + 4 tool previews + features + stats)
- /economy — Economic indicators dashboard (FRED API, ISR revalidate 3600)
- /dividends — Dividend stock tracker + dividend calendar (Yahoo Finance, ISR revalidate 3600)
- /exchange — Currency exchange calculator (180 countries, ISR revalidate 3600)
- /compound — Compound interest calculator + interactive chart (Static, client-side calc)
- /about — About page (required for AdSense approval, Static)
- /contact — Contact page with message form (Formspree, Static)
- /privacy-policy — AdSense compliant privacy policy (Static)
- /terms — Terms of service (Static)

---

## === NAVIGATION RULES ===
- Header nav must match benchmark site structure — tool categories, NOT just About/Pricing
- Nav items: Economy | Dividends | Exchange | Compound | About | Contact
- Mobile: hamburger menu with all nav items
- Active page: highlighted with accent color
- Logo: "FinCalc" bold + "Hub" regular, gold gradient text

---

## === DESIGN RULES ===
- Light mode DEFAULT
- Dark mode toggle: top-right corner of header on ALL pages
- Toggle: sun/moon icon, smooth transition, stored in localStorage
- CSS variables (light mode):
  --bg: #ffffff
  --surface: #f8fafc
  --surface2: #f1f5f9
  --border: rgba(0,0,0,0.08)
  --text: #0f172a
  --muted: #64748b
  --accent: #1e3a5f (dark navy)
  --accent2: #f59e0b (gold)
- CSS variables (dark mode):
  --bg: #0a0f1e
  --surface: #111827
  --surface2: #1f2937
  --border: rgba(255,255,255,0.08)
  --text: #f5f5f5
  --muted: #9ca3af
  --accent: #3b82f6 (blue)
  --accent2: #f59e0b (gold)
- Mobile-first breakpoints: 375 / 640 / 768 / 1024 / 1280 / 1536px
- Touch targets minimum 44x44px
- 8px grid spacing system
- NO ScrollToTop button
- Cross-browser: Chrome / Firefox / Safari / Edge
- iOS Safari 100vh bug fix applied

## === DESIGN PRINCIPLES ===
- All pages fully responsive — every breakpoint tested
- No duplicate functionality across menu items
- All hyperlinks and buttons: cursor: pointer on hover
- All links clickable and working — no dead links
- Page transitions: smooth (Next.js Link prefetching)
- Consistent colors, fonts, component styles across entire site
- Text color must complement site color scheme
- Charts: Recharts with accent colors matching site theme
- Cards: rounded-xl, subtle shadow, border
- Glassmorphism accents on hero sections

---

## === ADSENSE RULES ===
- AdSense placeholders in these locations:
  - /economy — sidebar + below chart
  - /dividends — sidebar + between sections
  - /exchange — below calculator result
  - /compound — sidebar + below chart
  - / landing — bottom section only (NOT above fold)
- Use div with id="ad-slot-[location]" as placeholders
- AdSense script in layout.tsx head
- NEVER place ads above the fold on landing page
- NEVER place ads that cover content or interrupt UX
- Privacy policy MUST mention Google AdSense cookies

---

## === GDPR/CCPA COMPLIANCE ===
- CookieConsent.tsx: fixed bottom bar, shows on first visit
- localStorage key: cookie_consent
- Buttons: "Accept All" (gold accent) + "Manage Preferences" (outlined)
- All text via useTranslations() — 7 languages
- Privacy Policy MUST include:
  - GDPR section: EU data subject rights, legal basis, retention periods
  - CCPA section: California consumer rights, right to know/delete/opt-out
  - Cookie Policy: essential, analytics, advertising (AdSense) cookies
  - Google AdSense opt-out: https://www.google.com/settings/ads
  - Contact: support@fincalchub.com

---

## === I18N RULES ===
- ALL visible text via useTranslations() — zero hardcoded strings
- 7 languages: en, fr, es, de, pt, zh, ja
- All calculator labels, results, error messages translated
- All page content translated
- Dates: use locale format

---

## === CONTACT PAGE ===
- Form fields: name, email, subject, message
- Submit via Formspree (free: 50 submissions/month)
- FORMSPREE_ID in .env.local
- Success/error messages via useTranslations()

---

## === SEO RULES ===
- generateMetadata() on EVERY page
- Unique title + description per page
- OG image per page
- sitemap.xml (all pages)
- robots.txt
- Structured data JSON-LD on calculator pages
- ISR pages: revalidate 3600 (1 hour)

---

## === PWA RULES ===
- manifest.json in public/:
  name: "FinCalcHub"
  short_name: "FinCalc"
  theme_color: "#1e3a5f"
  background_color: "#ffffff"
  display: standalone
- Icons: public/icons/icon-192.png + icon-512.png
  Dark navy background + white "F" letter centered
- Custom service worker: public/sw.js (NOT next-pwa — Turbopack incompatible)
  Cache strategy: cache-first static, network-first API
  Offline fallback: public/offline.html
- Register SW in layout.tsx via next/script afterInteractive
- appleWebApp metadata in layout.tsx
- .gitignore: public/workbox-*.js

---

## === CODING RULES ===
- No emojis anywhere in code
- Necessary comments only
- Never touch working code when fixing
- Build MUST pass 0 errors before push
- npm run build → fix ALL errors → git push
- next.config.ts: productionBrowserSourceMaps: false
- Server Components default — use client only when needed
- next/image WebP + lazy loading
- generateMetadata() on every page
- All interactive charts: 'use client' components
- API calls with ISR: fetch with next: { revalidate: 3600 }
- Error boundaries on all API-dependent sections
- Loading skeletons on all data-fetching sections

---

## === NEXT.JS 15 REQUIRED FEATURES ===
- App Router, TypeScript strict, Tailwind CSS v4
- next/font subset loading
- Route Handlers for API (contact form proxy if needed)
- Streaming / Suspense on data sections
- Turbopack (next dev --turbopack)
- dynamic import for Recharts components

---

## === ENVIRONMENT VARIABLES ===
FRED_API_KEY=
EXCHANGE_RATE_API_KEY=
FORMSPREE_ID=
NEXT_PUBLIC_ADSENSE_ID=ca-pub-XXXXXXXXXX

---

## === STATIC/ISR OPTIMIZATION ===
- / landing: force-static
- /compound: force-static (client-side calculation)
- /about, /contact, /privacy-policy, /terms: force-static
- /economy: ISR revalidate 3600
- /dividends: ISR revalidate 3600
- /exchange: ISR revalidate 3600
- NEVER fetch APIs at runtime on static pages
- Use SWR on client for real-time rate updates if needed

---

## === GIT COMMIT RULES ===
ALWAYS use these git config settings before any commit or push:
git config user.email "264125230+codemaina@users.noreply.github.com"
git config user.name "DanonLabs"

---

## === KNOWN CRITICAL ISSUES — NEVER REPEAT ===
1. next-pwa incompatible with Turbopack — use custom sw.js instead
2. yahoo-finance2: use server-side only — never expose in client bundle
3. FRED API: use ISR not client-side fetch — API key must not be exposed
4. ExchangeRate-API: 1500 req/month limit — use ISR revalidate 3600, never real-time
5. Recharts: always dynamic import — reduces initial bundle size
6. CookieConsent: use localStorage not cookies to avoid SSR mismatch

---

## === CURRENT STATUS ===
- [ ] Project initialized
- [ ] next-intl configured (7 languages)
- [ ] Dark mode toggle implemented
- [ ] Navigation (all tool categories)
- [ ] Landing page (benchmark match)
- [ ] /economy — FRED API dashboard
- [ ] /dividends — Yahoo Finance tracker
- [ ] /exchange — 180 currency calculator
- [ ] /compound — compound interest + Recharts
- [ ] /about page
- [ ] /contact page with form
- [ ] Privacy policy (AdSense + GDPR + CCPA)
- [ ] Terms page
- [ ] AdSense placeholders
- [ ] Cookie consent banner (GDPR/CCPA)
- [ ] SEO (metadata, sitemap, robots)
- [ ] PWA (manifest, sw.js, offline page, icons)
- [ ] Build 0 errors
- [ ] Vercel deployed

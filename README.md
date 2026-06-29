# RailSaathi — Indian Railways Companion

A complete, AdSense-ready Indian Railways information website built with Next.js 16, TypeScript, Tailwind CSS 4 and shadcn/ui.

**Domain:** https://railsaathi.in  
**Live API:** https://api.railradar.in/v1 (Bearer `rg_274b1a0304c949edb91b0be18b2002c9`)

## Features

1. **Live Train Running Status** — Real-time tracking with current location, speed, delay, platform info, and complete halt timeline.
2. **Trains Between Stations** — Find every train between any two stations, with departure/arrival times, days of operation, and live delay.
3. **Train Schedule & Route** — Complete timetable, halt list, distance, platform numbers, days of operation, average/max speed.
4. **PNR Status Check** — Realistic simulated PNR preview (passenger names, berth numbers, chart status). Clearly labeled as demo since IRCTC's PNR API is legally restricted.
5. **Seat Availability & Fare** — 6-day availability matrix across all classes and quotas with fares. Clearly labeled as simulated.
6. **Station Live Board** — Platform-style display of all trains arriving/departing any station in the next 2-8 hours.

## Why some features are "simulated"

Indian Railways restricts two pieces of information to IRCTC's official OTP-validated API:
- **PNR status with passenger names** — legally restricted, not available to third parties
- **Live seat availability with dynamic fares** — same restriction

RailSaathi clearly labels these as simulated previews (with a visible "Demo" banner and link to IRCTC) and explains in the Privacy Policy, Terms of Service, Disclaimer, and FAQ.

## AdSense readiness

This site is built to pass Google AdSense review:

- **Original content**: 6 in-depth articles in the InfoSection, 10 FAQ entries, blog index with 6 posts, About/Privacy/Terms/Disclaimer/Contact pages — all original, all multi-paragraph, all on-topic.
- **Clear navigation**: sticky header with 6 tool links, sticky feature-tabs sub-nav, footer with 3 link groups.
- **Required legal pages**: Privacy Policy (with AdSense cookie disclosure), Terms of Service, Disclaimer, Contact.
- **Mobile responsive**: tested on 390px, 768px, 1440px widths.
- **Fast**: server-side rendered, lookup endpoints cached 30 min, 30s revalidation on live data.
- **No intrusive ads**: 3 clearly-separated ad slots (top leaderboard, middle rectangle, bottom leaderboard) plus one on blog index — all using the official AdSense `<ins>` tag pattern.
- **Structured data**: WebSite schema with SearchAction, FAQPage schema, OpenGraph + Twitter cards, sitemap.xml, robots.txt, webmanifest.
- **HTTPS-ready**: assumes deployment behind HTTPS (Vercel, Cloudflare Pages, etc.).

## Setup for AdSense

1. Apply for Google AdSense at https://www.google.com/adsense
2. Get your publisher ID (format: `ca-pub-XXXXXXXXXXXXXXXX`)
3. Set it as an environment variable:
   ```
   NEXT_PUBLIC_ADSENSE_CLIENT=ca-pub-XXXXXXXXXXXXXXXX
   ```
4. Redeploy — ad slots will replace the "Advertisement" placeholders automatically.
5. After AdSense approval, create ad units in the AdSense dashboard and replace the placeholder slot IDs in `src/app/page.tsx` and `src/app/blog/page.tsx` with your real slot IDs.

## Tech stack

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript 5 (strict)
- **Styling**: Tailwind CSS 4 with shadcn/ui (New York)
- **API**: RailRadar REST API (`api.railradar.in/v1`)
- **Caching**: in-memory cache for lookup endpoints (30 min TTL)
- **Rate limit**: 1000 requests/day, 10/minute — handled gracefully with Next.js `revalidate` and short-circuit caching

## Development

```bash
bun install        # install deps
bun run dev        # dev server on port 3000
bun run lint       # eslint
bun run build      # production build (standalone)
```

## Project structure

```
src/
├── app/
│   ├── api/
│   │   ├── health/                    # smoke test for API key
│   │   ├── trains/
│   │   │   ├── lookup/                # all trains {number: name}
│   │   │   ├── between/               # trains between stations
│   │   │   └── [number]/
│   │   │       ├── details/           # static schedule
│   │   │       └── live/              # live running status
│   │   ├── stations/
│   │   │   ├── lookup/                # all stations {code: name}
│   │   │   └── [code]/live/           # station live board
│   │   ├── pnr/status/                # simulated PNR preview
│   │   └── seat-availability/         # simulated seat matrix
│   ├── about/                         # SEO content
│   ├── blog/                          # SEO content
│   ├── contact/                       # SEO content
│   ├── disclaimer/                    # SEO content
│   ├── privacy/                       # SEO content (AdSense-required)
│   ├── terms/                         # SEO content
│   ├── layout.tsx                     # root layout, metadata, AdSense script
│   ├── page.tsx                       # homepage with all 6 tools
│   ├── sitemap.ts                     # dynamic sitemap
│   └── robots.ts                      # robots.txt
├── components/
│   ├── features/
│   │   ├── live-train-status.tsx
│   │   ├── trains-between.tsx
│   │   ├── train-schedule.tsx
│   │   ├── pnr-status.tsx
│   │   ├── seat-availability.tsx
│   │   └── station-board.tsx
│   ├── adsense-slot.tsx               # AdSense ins element with placeholder fallback
│   ├── async-combobox.tsx             # station/train autocomplete
│   ├── hero.tsx                       # homepage hero
│   ├── feature-tabs.tsx               # sticky sub-nav
│   ├── info-section.tsx               # 6 SEO articles
│   ├── faq-section.tsx                # 10 FAQs with FAQPage schema
│   ├── site-header.tsx
│   ├── site-footer.tsx
│   └── theme-provider.tsx
└── lib/
    ├── railradar.ts                   # API client with caching
    └── utils.ts
```

## License

© RailSaathi. All rights reserved. Indian Railways data is sourced from the RailRadar API under their respective terms.

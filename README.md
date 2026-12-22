# FaceValueFC

Independent bilingual guide to official face-value football tickets and matchday travel for 29 top European clubs.

- Live site: [facevaluefc.com](https://facevaluefc.com)
- Dataset: verified 22 December 2026, season 2026/27 (`src/data/clubs.json`)
- English is the default language; Spanish is available from the header toggle

This repository is a Next.js static export. `npm run build` writes the site to `out/`. Production can be served from Cloudflare Workers Static Assets or GitHub Pages (`facevaluefc.com`).

## Local development

```bash
npm install
npm run dev
```

## GitHub Pages

Pushes to `main` run `.github/workflows/deploy-pages.yml`, which builds the static export and publishes `./out`. `public/CNAME` sets the custom domain to `facevaluefc.com`, and `public/.nojekyll` keeps `/_next/` assets reachable.

## Cloudflare Workers Builds

- Build command: `npm run build`
- Deploy command: `npx wrangler deploy`
- Static assets directory: `out`
- Production URL: `https://facevaluefc.com`

Ticket alerts are email-only. The static site posts to `NEXT_PUBLIC_ALERTS_API_URL` (for example `https://alerts.facevaluefc.com/api/subscribe`). The Cloudflare Worker + D1 package lives in `workers/alerts-api/`. If the API URL is unset, the form shows a preview fallback instead of saving locally.

## Affiliate IDs

Tracking values live in `src/config/affiliates.ts`:

- GetYourGuide `partner_id=X0OJ6EH`
- Travelpayouts Drive script `https://emrldtp.com/NjIxMzEx.js?t=621311`
- P1 Travel Partnerize `camref:1100l6BcuN` via `buildP1TravelLink()` in `src/config/affiliates.ts`
- Booking.com `aid`

Official club ticket URLs always come from the verified dataset and are not rewritten.

Verified P1 Travel destinations live on each club in `src/data/clubs.json` (`p1_travel_url`). Date-matched fixture pages live in `src/data/p1-travel-events.json`. After `npm run build`, run `npm run check:p1` to confirm every generated hospitality link uses the live camref, a unique `adref`, and a verified destination.

## Scripts

- `npm run dev` — local server
- `npm run build` — static export to `out/`
- `npm run check:p1` — verify P1 Travel affiliate links in `out/`
- `npm run generate:llms` — rebuild `public/llms.txt` from `src/data/clubs.json`
- `npm run generate:icons` — rasterize the square logo mark into favicon and app icons
- `npm start` — preview the static `out/` folder

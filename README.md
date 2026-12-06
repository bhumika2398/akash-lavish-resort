# Akash Lavish Resort

Next.js (App Router) · TypeScript · Tailwind · GSAP · Lenis · Framer Motion · React Three Fiber · Zod · Nodemailer

## Run
    npm install
    npm run dev        # http://localhost:3000
    npm run build && npm start

## Media
- Originals: `media-originals/...` (only ever read; outside `public/`, so not deployed; ignored by Git, so keep your own backup).
- `npm run media` writes web copies to `public/media` (needs ffmpeg). `-- --force` rebuilds.
- Captions, alt text, categories and focal points: `data/media.ts`.
- To add a photo: add it to the list in `scripts/media.mjs`, run the script, describe it in `data/media.ts`.

## Brand
Final files in `public/brand`, component in `components/brand/Logo.tsx`, early options in `docs/brand-options`.

## Facts still needed ("Confirm" tags on the site)
| What | Where |
| --- | --- |
| Phone, WhatsApp, email, SMTP | `.env.local` and your host |
| Address, coordinates, rating, reviews, timings, distances, social links, offers, FAQs, facilities | `data/site.ts` |
| Room prices, sizes, beds, capacity, rules, cancellation | `data/rooms.ts` |
| Activity durations, prices, safety details | `data/activities.ts` |
| Menu (then set `isSample: false`) | `data/menu.ts` |

## 3D
The Resort World layout is illustrative. A `.glb` in `public/models` replaces the built-in landscape.

## Forms
`/api/contact` validates with Zod, has a honeypot and rate limit, and emails through SMTP. There is no database: without SMTP settings nothing is sent or stored.

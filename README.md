# Golden Gate Facilities Management Services — Website

Next.js 15 (App Router) · React 19 · GSAP ScrollTrigger · plain CSS (`app/globals.css`) · static generation.

## Setup
```bash
npm install
cp .env.example .env.local   # fill in real phone, WhatsApp, email, address, licence, keys
npm run dev                  # http://localhost:3000
npm run build && npm start   # production
```

## Where things live
| What | File |
|---|---|
| Contact details / NAP / WhatsApp number (single source) | `.env.local` → `lib/site.js` |
| All page copy: services, industries, jobs, blog, FAQs | `lib/content.js` |
| SEO metadata helper + Organization/LocalBusiness/WebSite schema | `lib/seo.js` |
| Scroll-scrubbed hero video (stages, video paths, ffmpeg settings) | `components/client/HeroVideo.js` |
| Enquiry / candidate / employer forms + quote modal | `components/client/EnquiryForm.js` |
| Form API (honeypot, hCaptcha, validation, storage, CRM, email) | `app/api/enquiry/route.js` |
| Brand asset generator (transparent logo, emblem, favicon, OG) | `scripts/brand.mjs` → `npm run brand` |

## Placeholders to replace
- **Hero video:** five stock clips in `public/video/hero-1.mp4` … `hero-5.mp4` (Mixkit free licence, 720p) plus `poster-1.webp` … `poster-5.webp`. For 1080p, download the HD versions from mixkit.co (free account) or Pexels and overwrite the files with the same names; keep each under ~8 MB. The clip list is `CLIPS` in `components/client/HeroVideo.js`.
- **Contact/licence:** `.env.local`.
- **Stats, testimonials, client logos:** `app/page.js` (marked PLACEHOLDER).
- **Leadership name, RA licence:** `app/about/page.js`.
- **Job openings:** `jobs` in `lib/content.js`.
- **Blog author:** `AUTHOR` in `app/insights/[slug]/page.js`.
- **Socials:** `lib/site.js`.

## Integrations
- **Forms:** stored to `data/submissions.jsonl` (swap for a DB), posted to `CRM_WEBHOOK_URL`, emailed with auto-reply through Resend (`RESEND_API_KEY`). CV is attached to the notification email.
- **Spam:** honeypot always on; hCaptcha switches on when `NEXT_PUBLIC_HCAPTCHA_SITEKEY` + `HCAPTCHA_SECRET` are set.
- **Analytics:** GA4 (consent mode) + Meta Pixel load when their IDs are set. Events: `generate_lead`, `job_apply`, `whatsapp_click`, `call_click`.
- **WhatsApp:** floating button with a page-aware message, plus header, footer, contact and service CTAs. Tap-to-call button on mobile.

## SEO
Per-page title/description/canonical/hreflang (en-AE, en-IN), OG/Twitter image, JSON-LD (Organization, LocalBusiness, WebSite+SearchAction, Service, FAQPage, BreadcrumbList, JobPosting, Article), `/sitemap.xml`, `/robots.txt` (AI crawlers allowed), `/llms.txt`.

## Deploy
Vercel: import the repo, add the env vars, deploy. For the JSONL store, use a database on serverless hosts, because their filesystem is ephemeral.

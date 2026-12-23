# Implementation plan

Built one step at a time. Each step ends with a review; the next starts only after approval.

## Decisions
- **Stack:** Next.js (TypeScript). Database, accounts and file storage (proposed: Supabase) and Paystack are added when the store needs them.
- **Motion:** Embla (hero carousel) and Motion (entrance and scroll animation). Reduced-motion settings are respected.
- **Theme:** orange `#F26B1D` and black `#1A1A1D` (soft charcoal) on white. Replaces the brief's navy and champagne gold, at the client's request.
- **Type:** Archivo (headings), Inter (body), self-hosted.
- **Logo:** construction icon (tower crane and building) with the company name in `public/brand/`.
- **Imagery:** free stock photos and video, plus a few generated images for people scenes, with no faces shown. See `public/CREDITS.md`. All to be replaced with the company's own work.

## Sitemap
Home · About · Services · Drawing Store (category, product, cart, checkout) · Custom Design · Construction · Projects (detail) · Blog (article) · Contact · Account · Admin · Legal pages

## Steps
| # | Step | Contents | Status |
|---|---|---|---|
| 1 | Foundation and home | Brand, design tokens, header, footer, home page with 3-slide hero and scroll animation | Approved |
| 2 | Company pages | About, Services, Contact, lighter phone hero | Approved |
| 3 | Construction and portfolio | Construction, Projects, project detail (Phase 1 complete) | Approved |
| 4 | Drawing store | Store, search and filters, product pages, cart, checkout that sends the order to WhatsApp | **Built, awaiting review** |
| 5 | Online payment (later) | Database, accounts, Paystack with server-side verification, protected downloads, email | Next |
| 6 | Requests and dashboards | Custom design and construction forms with uploads, customer and admin dashboards | |
| 7 | Blog, legal, launch | Blog, policies, SEO, analytics, backups, deployment, admin training | |

## Needed from Dream Crafters
1. Company email address and social media links.
2. Real project photos and renders, with location and status.
3. Drawing packages: files, specifications and prices.
4. Paystack business account (Ghana).
5. Domain `dreamcraftersdesigns.com` registered, and a hosting choice.
6. Genuine client testimonials, with permission. The section stays hidden until then.

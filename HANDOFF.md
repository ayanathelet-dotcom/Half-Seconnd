# Half Second frontend: handoff and continuation guide

Give this file and the whole project folder to any Claude (or developer) to continue the work.

## 1. The project in one paragraph

Half Second is a **video shooting and editing agency**. This is its frontend: a public website
(home, work, contact) and a private admin dashboard (login, overview, videos, enquiries).
Stack: **React 19 + Vite + Tailwind CSS v4 + framer-motion + Lenis (smooth scroll)**.
Fonts are bundled (no Google Fonts request): **Playfair Display** (headings) and **Hanken Grotesk** (body).
The backend is a separate Node/Express/MongoDB/ImageKit project that is **already deployed and working**.
Do not change the backend. This frontend only calls its API (section 5).

## 2. Design brief (what the owner asked for)

- Very beautiful, **clean and minimal**, light theme, in the spirit of wisprflow.ai (inspired by, never copied).
- **Wispr-style animation**: word-by-word headline reveals, soft drifting gradient blobs, a live animated demo
  card in the hero, sticky stacked service cards with mini animations, scroll-linked progress, smooth scrolling,
  floating pill navbar that hides on scroll down, animated FAQ.
- **Playfair-style serif** for headings, with italic accent words written as `*word*` in the SplitWords component.
- Logo, client logos, showreel and testimonials are **intentionally empty**. They render tasteful placeholders and
  fill themselves in from `src/config/site.js` (`logoSrc`, `clients`, `reelUrl`, `testimonials`).
- Brand name: **Half Second**. Concept: "you have half a second to hook a viewer."
- Never invent client names, testimonials, statistics or prices. Leave them empty or clearly labelled as examples.

## 3. Design system (single source of truth: `src/index.css` `@theme`)

| Token | Value | Use |
|---|---|---|
| paper | #F7F8FB | page background |
| panel | #FFFFFF | cards, inputs |
| ink / ink-2 | #0F1218 / #1C2026 | text, dark buttons |
| mute | #5F6674 | secondary text |
| line | #E4E7EE | borders |
| chroma / chroma-deep | #2A3BFF / #1B2BD6 | accent blue |
| sky, lilac, butter | #DCE4FF, #E9E2FF, #FFF0BD | soft section washes |
| ok / danger | #138A4B / #C2321F | status |

- `font-serif` = Playfair Display, `font-sans` = Hanken Grotesk. `.display` utility = serif heading style.
- Shapes are soft: pills for buttons (`rounded-full`), `rounded-xl` inputs, `rounded-[2rem]` big cards.
- Motion rules: animate only `transform` and `opacity` (plus small blur on reveals), ease `[0.22, 1, 0.36, 1]`,
  every animation has a `prefers-reduced-motion` fallback, loops pause when off-screen, no heavy 3D.

## 4. File map

```
src/
  main.jsx, App.jsx, index.css
  config/site.js              name, email, logo, clients, reel, testimonials, socials (EDIT HERE FIRST)
  lib/api.js                  axios client (cookie auth), error helper        [from tested version]
  lib/format.js, status.js    date helpers, status labels/colours
  context/AuthContext.jsx     admin session via GET /admin/auth/me           [from tested version]
  components/motion/          SmoothScroll, Reveal, SplitWords, Marquee, Magnetic, Blobs
  components/ui/              Button, Field, Modal, Badge, Thumb, Logo, ...
  components/site/            Navbar, Footer, Hero, CutDemo, Clients, Reel, WorkSection, VideoCard,
                              Services (+ visuals), FormatMorph, Process, Testimonials, Faq, CtaBand
  components/admin/           dashboard widgets and modals
  layouts/                    SiteLayout (smooth scroll), DashboardLayout
  pages/site/                 Home, Work, Contact
  pages/admin/                Login, Overview, Videos, Enquiries
```

## 5. Backend API contract (unchanged, already live)

Base URL = `VITE_API_URL` (production) or `/api` (dev proxy to `VITE_PROXY_TARGET`). Cookies: `withCredentials: true`.

- Public: `GET /videos?page&limit` -> `{data:[{_id,name,description,video:{url,thumbnailUrl},createdAt}],pagination}`;
  `POST /enquiries {name,email,message,preferredDate,website(honeypot)}`
- Auth: `POST /admin/auth/login {email,password}`, `POST /admin/auth/logout`, `GET /admin/auth/me`
- Videos (admin): `GET /admin/videos` (+status, search, page, limit), `GET /admin/videos/stats`,
  `POST /admin/videos` (multipart: name, description, status, video), `PATCH|DELETE /admin/videos/:id`
- Enquiries (admin): `GET /admin/enquiries` (+status, search, page, limit), `GET /admin/enquiries/stats`,
  `PATCH /admin/enquiries/:id {status, internalNotes}`, `DELETE /admin/enquiries/:id`
- Responses look like `{success, data, pagination}`; errors like `{success:false, message}`.

## 6. Run, build, deploy

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
npm run dev              # http://localhost:5173 (proxies /api to VITE_PROXY_TARGET)
npm run build            # output in dist/
```

Deploy `dist/` on Cloudflare Pages or Netlify. Set `VITE_API_URL=https://<backend>/api` at build time.
The host must send every path to `index.html` (Netlify: `public/_redirects` with `/* /index.html 200`).
The backend `CLIENT_URLS` must contain the exact frontend URL.

## 7. How to verify any change (do this before finishing)

1. `npm run build` must pass.
2. Run the app against a mock or real API and open it in a real browser (Playwright is fine).
3. Check desktop (1440px) and mobile (390px): no horizontal scroll, no console errors, animations start and stop.
4. Test reduced motion (`prefers-reduced-motion: reduce`): content must still be fully visible and readable.
5. Test the flows: contact form validation and success, admin login, session persists on reload,
   upload a video, edit, publish/unpublish, delete, change enquiry status and save notes, logout.

## 8. Status checklist

**Done and verified (build passes; 21 website checks and 23 dashboard checks pass in a real browser against a mock API; no console errors; no horizontal overflow at 390px; reduced-motion works):**

- [x] Design system (Playfair Display + Hanken Grotesk bundled, soft light theme, tokens in `src/index.css`)
- [x] Public website: Home, Work, Contact, 404
  - [x] Floating pill navbar that hides on scroll down, full-screen mobile menu
  - [x] Hero: word-by-word headline reveal, drifting gradient blobs, animated "raw footage to final cut" demo card
  - [x] Clients strip (empty placeholder), Showreel frame that grows on scroll (empty placeholder)
  - [x] Selected work from the API (card hover, full-size video player modal)
  - [x] Services as sticky stacked cards with three looping mini-animations
  - [x] "One edit, every format" aspect-ratio morph switcher
  - [x] Process with scroll-linked progress line, Testimonials (empty placeholder), animated FAQ
  - [x] Closing CTA, footer with large faded wordmark
  - [x] Lenis smooth scrolling (website only), `prefers-reduced-motion` fallbacks
- [x] Admin dashboard (logic carried over from the earlier tested version, restyled to the new theme):
  login, session persistence, overview stats, videos (upload with progress, edit, publish/unpublish, delete, search, filter),
  enquiries (filter, search, status, private notes, reply, delete), sidebar new-enquiry badge
- [x] Handoff documentation (this file)

**Intentionally empty (owner will supply):** logo (`SITE.logoSrc`), client logos (`SITE.clients`),
showreel (`SITE.reelUrl`, `SITE.reelPoster`), testimonials (`SITE.testimonials`). Set `SITE.showPlaceholders = false` to hide an empty section.

**Not done / next steps (in suggested order):**

- [ ] Owner discussion about the backend (planned after the frontend is complete). The API contract is in section 5.
- [ ] Replace placeholder contact email and social links in `src/config/site.js`.
- [ ] Add real logo, client logos, showreel and testimonials, then re-check spacing with real content.
- [ ] Review and personalise the copy (FAQ answers, service descriptions, hero text). Do not add prices or invented claims.
- [ ] Optional polish: Open Graph share image and meta tags, favicon from the real logo, analytics.
- [ ] Deploy (section 6). Previous deployment used Cloudflare Pages (frontend) and Render (backend).
  After deploying: set `VITE_API_URL`, and put the exact frontend URL in the backend `CLIENT_URLS`.
- [ ] If a browser shows the admin login failing on a custom-less setup (frontend and backend on unrelated domains),
  that is the cross-site cookie limit. Fix by using subdomains of one domain (`api.yourdomain.com`) and `COOKIE_SAMESITE=lax` on the backend.

**Known notes:**

- The dashboard upload limit text comes from `SITE.maxVideoMB` and must equal the backend `MAX_VIDEO_SIZE_MB`.
  ImageKit's own plan limit also applies (free plan: 100 MB per video).
- The old (first) version of this frontend is superseded by this one. Do not merge them.

## 9. Rules for whoever continues

- Keep the design minimal. Add polish by refining spacing and motion, not by adding sections.
- Reuse tokens and primitives. Do not add colours or fonts outside the theme.
- Do not fabricate content (logos, testimonials, stats). Placeholders must be obviously placeholders.
- Do not touch the API contract in section 5 unless the owner says the backend changed.

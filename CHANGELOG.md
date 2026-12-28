# Changelog

Versions are git tags (`vX.Y.Z`) on `main`. Earlier releases (`v2.1.0`, `v2.0.0`, `1.0.0`) predate this file.

## [Unreleased]

## [3.15.2] - 2026-12-28

### Added
- Blog post "You Can't Change Your Fingerprint", in Spanish and English, with its own covers: the December 26 attack on Ecuador's Registro Civil, the future of biometrics, where citizens' data lives, and a proposal for one jointly governed national system.

### Changed
- The AI security post describes the May 2026 Registro Civil leak as alleged, since the institution denied it.

## [3.15.1] - 2026-12-21

### Added
- Talk draft "Built for Agents. And the Juniors?", in Spanish and English: 39 slides drawn from the "Where Do Juniors Fit Now?" post, each figure with its source on the slide. Private to the owner until it has an event.

### Fixed
- Talk icon grids with five or six items no longer run into the slide footer under a two-line title.

## [3.15.0] - 2026-12-21

### Added
- Blog post "Where Do Juniors Fit Now?", in English and Spanish: Rattle and the run of agent-first tooling, entry-level hiring data from the US and Latin America, the IT department as a swarm of agents, Anthropic's responsibility, university and AI bans, and a roadmap for starting in tech today, with a cover per language.

### Changed
- E2E CI skips a tree that already passed: a passing run leaves a marker named after the git tree it tested, so the squash merge on develop and the release PR to main no longer rerun the suite on the same files. Playwright runs with 4 workers in CI.

## [3.14.1] - 2026-12-15

### Added
- Twenty-two skills from TicketStudio and ticketmesh: Svelte, SvelteKit, Bits UI, Paraglide, Vite, Zod, Leaflet, ESLint, Prettier, Mock Service Worker, axe, Protocol Buffers, WebSockets, JWT, JSON Schema, Pydantic, uv, Docker Compose, BigQuery, Trivy, Dependabot and commitlint.

## [3.14.0] - 2026-12-15

### Added
- TicketStudio, in English and Spanish, first in the projects list: the phone-first ticket platform built on ticketmesh (SvelteKit), with the buyer storefront, the Studio for businesses and the admin console, its measured figures, flow, decisions, product shot and share image. Marked in progress.

### Changed
- ticketmesh describes the full platform it backs: nine services, business accounts, discovery by distance, referrals, cancellations with refunds, ticket transfer, reporting, analytics and real payments. Still in progress; the near-me read p95 (4.6 ms) replaces the 600 holds/s figure, and a decision on reporting from events is added.

## [3.13.0] - 2026-12-03

### Added
- Blog post "Ready for the Next Feature", in English and Spanish, drawn from the talk at Universidad Indoamérica: where work lives (REST, GraphQL, events, queues), the percentiles that decide it and the tests that guard them, with a cover per language.

## [3.12.0] - 2026-11-29

### Added
- ticketmesh, in English and Spanish, first in the projects list: a distributed ticketing backend for flash sales (Go, Python, TypeScript; NATS locally, Pub/Sub on GCP), with its figures, flow, decisions, product shot and share image.
- Ten skills from it: gRPC, NATS, OpenTelemetry, Prometheus, Grafana, Jaeger, k6, Fastify, SQLAlchemy and Vitest.

## [3.11.0] - 2026-11-27

### Added
- Skills for the technologies behind the new projects: pgvector, Alembic, DuckDB, AWS Lambda, Step Functions, S3, Pub/Sub, MediaPipe, pandas, PyQt5 and BLoC.

### Changed
- RAG Evals is marked completed, with its answer evaluation: faithfulness 0.946 and citation precision 0.643 on 50 SciFact claims, at $0.00071 per answer.
- Football Data Pipeline is marked completed: it runs end to end on Floci, a local AWS emulator.
- Projects tagged Tailwind now use the skill's name, Tailwind CSS.

## [3.10.0] - 2026-11-27

### Added
- Three backend projects, in English and Spanish, each with measured figures, a flow and its decisions: RAG Evals, Payments Ledger (Go) and Football Data Pipeline (AWS, Terraform).
- Four more projects, in English and Spanish, each with figures, a flow and its decisions: Football Altitude Data, Sign Language Alphabet, LBPH Face Recognition and Hand Tracking.
- Project flows mark AI models (a CNN, Whisper, MediaPipe) apart from AI agents.
- Vector Search in Go, in English and Spanish: an HNSW index with a parallel build and lock-free search, with its figures, flow, decisions, product shot and share image.

### Changed
- Football Data Pipeline now reports its end-to-end run on Floci, a local AWS emulator: 39.1 s for the scheduled run, labelled as emulator figures.

## [3.9.0] - 2026-11-26

### Added
- CodeSentry Swarm in the projects, in English and Spanish, with its product shot and share image.
- Project pages show the project in numbers, how it works as a flow of steps, and the decisions behind it, with what each one cost. Each section appears only when the project has data for it.

### Fixed
- Page titles no longer break inside a word: a long word shrinks the title until it fits.

## [3.8.3] - 2026-11-17

### Added
- Kairo app legal pages, in English and Spanish: privacy policy (`/kairo/privacy`) and how to delete your account (`/kairo/delete-account`).

## [3.8.2] - 2026-11-11

### Added
- Skills: the 16 technologies named in the career section that the catalog was missing (Datadog, Coralogix, New Relic, CloudFormation, Django, PHP, MySQL, Strapi, Contentful, Shopify, WordPress, WooCommerce, npm, YOLO, MATLAB, Arduino).

### Fixed
- On phones the CV language menu is as wide as the "Download CV" button.
- The Amazon Web Services skill icon loads again.
- "Tailwind" no longer appears twice in the skills catalog.

## [3.8.1] - 2026-11-11

### Changed
- The About share image shows the current figures: years of experience, GDG Quito community size (5.7K+) and years organizing.

## [3.8.0] - 2026-11-11

### Added
- CV in Harvard format, in English and Spanish, printed from the same role data as the career section (`/api/cv/<lang>`, `npm run cv:pdf`). "Download CV" on the home page now opens a menu to pick the language.

### Changed
- Years of experience are counted from their start dates (career: July 2020, GDG Quito: April 2023) instead of typed by hand, across the home page, About, the CV, structured data and the share-image script.
- `Button` forwards its ref and extra attributes, so it can be a menu or dialog trigger.
- About shows the current size of the GDG Quito community (5.7K+), matching the career section and the CV.

### Removed
- The Canva-exported English CV (`CV_SebastianAlvarez_FS_EN.pdf`).

## [3.7.2] - 2026-11-11

### Changed
- Career section rewritten with the owner: official titles and dates, measurable results, SoFi Tech Solutions (formerly Galileo) with its new logo, ioet split into internship and engineer roles with a per-project breakdown and stack, and older roles rewritten around concrete projects. English and Spanish.
- `RoleExplorer` shows the key stack of each role as tags and can list the projects inside a role.

## [3.7.1] - 2026-11-04

### Changed
- The "De Endpoints a Enjambres de Agentes" talk grows from 14 to 45 slides: concrete failure modes, the four patterns with code from the demo, how CodeSentry Swarm works, its repos and road ahead, and measured results.

## [3.7.0] - 2026-11-04

### Added
- The "De Endpoints a Enjambres de Agentes" talk as a draft deck (`/slides/agents-backend-gcp`) for DevFest, in Spanish and English: backend patterns on Google Cloud for autonomous systems, with the CodeSentry Swarm demo.

### Fixed
- `/projects` on phones: the status filters stay inside the screen, scrolling sideways within their own row.

## [3.6.2] - 2026-10-27

### Fixed
- Switching language keeps the dark theme and the animations. Since 3.6.0 the switch remounts the root layout, which cleared the theme and the motion flag on <html> until a full reload.

## [3.6.1] - 2026-10-27

### Fixed
- Project pages hydrate cleanly for readers west of UTC: a start date like "2026-08" was formatted in local time, so the prerendered page (UTC) and the browser disagreed on the month.

## [3.6.0] - 2026-10-27

### Changed
- Every public page is prerendered in both languages and served from Vercel's CDN cache instead of being rendered on each visit: pages live under `app/[locale]` and the middleware serves the visitor's language (cookie, else browser, else English). URLs are unchanged. Cold starts no longer hit readers, and in-site navigation can prefetch whole pages.
- Content Security Policy: public pages get a static policy (cached HTML can't carry a per-request nonce); the owner's slides area keeps a fresh nonce with 'strict-dynamic'.
- The language switch also reloads server-rendered content in the new language.
- `api/revalidate` revalidates each language's page for a public path.
- Each route's loading skeleton is drawn from the route's own components, with the page's exact shapes and sizes; articles and projects get their own.

## [3.5.6] - 2026-10-26

### Changed
- Moving between pages answers at once: the header and a page skeleton show while the next page renders, and Next.js can prefetch it.
- After the first page, the intro is a short 240ms settle instead of the staggered, blurred 800ms focus-in; the first visit keeps the full intro. A title is readable after a click in about 220ms instead of about 900ms.

## [3.5.5] - 2026-10-25

### Fixed
- Home: the contact card no longer runs into the Talks band above it; it gets the section's top spacing when Talks is shown.

## [3.5.4] - 2026-10-25

### Fixed
- Talk cards (/slides and the home page) no longer repeat the title: they show the talk's first statement slide, else a quote or its figures, and only fall back to the title slide.

## [3.5.3] - 2026-10-25

### Added
- Blog post "When AI can clone your app" / "Cuando la IA puede clonar tu app": ArtCraft, REA and AI-driven reverse engineering, with sources.
- Blog covers drawn from HTML with the Lumen kit (`scripts/blog-covers`, `scripts/generate-blog-covers.js`): a short phrase and objects from each post's world, one cover per language (`<slug>.webp`, `<slug>.es.webp`).

### Changed
- Every post uses the new covers, replacing the AI-generated images (about 30 KB each instead of about 250 KB).

## [3.5.2] - 2026-10-24

### Fixed
- The "De la idea al Micro-SaaS" seed mirrors the talk in production: the owner's edited copy (without the case study and a few slides) restructured with the new material, 44 slides with a source under every figure. The 3.5.1 rework had only reached the seed, so production, which serves the stored copy, never showed it.

## [3.5.1] - 2026-10-24

### Added
- `/slides` follows the site's metadata pattern: it's in the page registry with its own title, description and keywords in both languages, and its own share card (`/og/slides.png`, from `scripts/generate-og-images.js`). Structured data: the listing is a `CollectionPage` of talks and each published deck a `PresentationDigitalDocument` with its PDF.
- Stats and statement slides can show where their figures come from (a citation under them, editable in the editor). The Git, Python and Firebase vs Supabase talks show their sources.
- The "De la idea al Micro-SaaS" talk reworked: the engineer's role shifting from writing code to architecture, deployment, costs and risk; a new module on security in the AI era (OWASP Top 10:2025, insecure AI-generated code, package hallucinations); the speaker's story; and a source under every figure.

### Changed
- A draft deck's share image is the talks card instead of the home one, and a deck's Open Graph locale matches the language it's shown in.

## [3.5.0] - 2026-10-23

### Added
- The "De la idea al Micro-SaaS" talk as a draft deck (`/slides/idea-micro-saas`) for a university talk on 11 November 2026, in Spanish and English: finding real problems, building with AI as a conductor, industry standards with a pipe head-loss case study (Python, FastAPI, Next.js), and the student Micro-SaaS, with a slide for professors in each module.

## [3.4.0] - 2026-10-23

### Added
- The "Firebase vs Supabase" talk as a draft deck (`/slides/firebase-vs-supabase`), grown from the GDG Quito Firebase talk and the blog post of the same name, updated to October 2026, in Spanish and English: what a BaaS is, each platform's model and features, a head-to-head comparison with pricing and Firebase SQL Connect, and how to choose.

## [3.3.0] - 2026-10-23

### Added
- The "Python tipado" talk as a draft deck (`/slides/python-typing`, [#88](https://github.com/listerineh/personal-portfolio/pull/88)), rebuilt from its Canva version and updated to Python 3.15, in Spanish and English: type systems, type hints from PEP 484 to 3.15, good practices and tools, Python against other languages, and a before/after example.

### Fixed
- The back button in a presentation returns to the `/slides` listing instead of the home page, and is labeled "Back to talks".

## [3.2.1] - 2026-10-23

### Fixed
- Saving a deck from the editor failed in production with "Firestore has already been initialized": Firestore is now configured with `initializeFirestore`, which is safe however many server chunks load it.

### Changed
- The e2e job runs on `ubuntu-24.04`: Playwright 1.58 can't install its browsers on `ubuntu-latest` now that it resolves to 26.04.

## [3.2.0] - 2026-10-23

### Added
- Talks at `/slides/<slug>` ([#83](https://github.com/listerineh/personal-portfolio/pull/83)): presentations in Lumen where only the accent changes per deck, drawn on a fixed 1920×1080 canvas from a closed set of 15 layouts (title, intro, section, statement, bullets, two columns, images, stats, quote, code, Mermaid diagram, embed, icon grid, closing) validated with zod. Keyboard and touch navigation, build steps, deep links, fullscreen, speaker notes kept out of the public page, and the site's light/dark theme.
- Bilingual decks: one deck with an optional translation into the other language (only the text that differs is stored); the viewer follows the site's EN/ES switch on the same URL.
- Owner-only editor at `/slides/<slug>/edit`: a form per layout with a live preview, drag-and-drop image upload (WebP, EXIF stripped), icon picker, gallery of layouts to add, per-language editing with translation progress, and versioned saves that refuse to overwrite a newer version. `/slides/manage` creates and deletes decks. Sign-in is Auth.js with GitHub, allowlisted to one account id. Needs `AUTH_SECRET`, `AUTH_GITHUB_ID`, `AUTH_GITHUB_SECRET` and `SLIDES_OWNER_GITHUB_ID`.
- Decks in Firestore and images and PDFs in Firebase Storage (server-only access, deny-all rules), with the last 20 versions kept. Without Firebase, decks come from the repo seeds.
- Code highlighted with shiki on the server, Mermaid diagrams rendered in the editor and stored as sanitized SVG, and embeds from an allowlist (YouTube, Vimeo, CodeSandbox, StackBlitz, Figma).
- PDF download per deck, version and language: headless Chromium prints `/slides/<slug>/print` and the file is cached in Storage.
- Talks on the home page and in a `/slides` listing, a Talks link in the header, mobile menu and footer, a share image per deck at `/og/slides/<slug>.png`, and published decks in the sitemap.
- The "Git, GitHub & GitFlow" talk as a draft, in Spanish and English.
- Design system: `Select`, `SegmentedControl`, `ImageDropzone`, `IconPicker`, `GalleryPicker` and `DeckCard`, each with a story.
- Kairo, the open-source iOS and Android task app, in the projects list (English and Spanish), with a product shot and a share image.

### Changed
- Node 22 is required (`engines`), for the Firebase Admin SDK; CI workflows moved to Node 22.
- Content Security Policy allows the GitHub sign-in form and the embed origins.

## [3.1.0] - 2026-10-20

### Changed
- Every blog post rewritten in English and Spanish in a more natural, first-person voice (no AI-style scaffolding), with new titles and excerpts. Factual errors fixed along the way (versions, dates, pricing, outdated snippets) and unverifiable claims removed.
- First visits follow the browser's language (`Accept-Language`) instead of always English; a language picked with the switcher still wins. One `requestLocale()` replaces the cookie checks repeated in each page.

### Fixed
- The new-post notification only fires when a post file is added. Editing existing posts or helper modules in `src/lib/data/blog` no longer emails every subscriber.

### Added
- Weekly digest for the owner (Vercel Cron, Mondays 08:00 Quito): subscribers, joins and leaves, views and reactions with the top posts, contact messages and CSP reports, from weekly counters in Redis. Needs `CRON_SECRET`.
- "Three posts to start with": three days after confirming, new subscribers get the most-read posts (scheduled with Resend, cancelled if they unsubscribe first).
- Newsletter double opt-in: subscribing emails a signed confirmation link (valid 7 days) and only `/newsletter/confirm` adds the contact, so nobody can sign up someone else's address. Per-address limit on confirmation emails. Fixes re-subscribing after unsubscribing (the contact stayed unsubscribed).
- Every email redesigned in Lumen on one shared layout with a plain-text version (`src/lib/email`): subscription confirmation, welcome, unsubscribe link, new post (now with the post's share card) and the contact form, which now sends from `hello@listerineh.dev` instead of Resend's test sender.
- After each article: the three most related posts (40% shared tags, 60% similar text, the same in both languages) instead of the latest three, and links to the previous and next post by date (`PostPager` in the design system, with a story).
- Share image per blog post with its title, byline and cover, drawn on demand by `next/og` at `/og/blog/<slug>.png` (Geist TTF in `src/assets/fonts`, cover converted with sharp, cached on the CDN by a versioned URL). Also used as the article's structured-data image.
- Content Security Policy on every page: per-request nonce, `'strict-dynamic'` in production, host list on previews (Vercel toolbar), violations reported to `/api/csp-report` and logged. Storybook, API routes and static files are excluded.
- Playwright: CSP header and nonce checks, and no violations on any page in either language.
- Pause control in the hero (WCAG 2.2.2): stops the card deck, the rotating words, the drifting halos and the looping dots. Per visit; hidden under reduced motion.
- `PauseButton` in the design system (with a story), now shared by the hero and the skills rows. `CardStack` and `RotatingWords` take a `paused` prop.
- Playwright: the hero pause is tested with motion on, using a fake clock.

### Removed
- `public/og/blog/*.jpg` and the `covers` step of `generate-og-images.js`: the blurred-cover share images the new cards replace.
- The `animate` prop on `Title`, `Text`, `SectionLabel` and `AccentCard`: it added a `reveal-up` class that no longer exists (scroll motion lives in `<Reveal>`).

## [3.0.0] - 2026-10-19

The whole site redesigned into **Lumen** ([#67](https://github.com/listerineh/personal-portfolio/pull/67)).

### Changed
- New visual system: neutral grounds, rounded surfaces, Geist, amber `#D97706` as the only accent, spring motion tied to scroll (see `DESIGN.md`).
- Home rebuilt: full-screen hero with a draggable deck of cards, then career, projects (carousel), skills (moving rows with a filter), latest articles and contact.
- Every inner page redesigned: about, projects and project detail, skills, blog and article, contact, why, privacy, terms, cookie dialog, error, 404 and offline pages.
- Blog listing shows every post at once (no lazy loading); search matches every word in any order.
- One metadata helper for all pages; new PNG/JPG share images in `public/og/`, app icons in `public/icons/`, updated manifest.
- Pages are `no-cache` instead of `no-store` (back/forward cache); `/og` and `/icons` are cacheable.
- Only the visitor's language ships to the browser; the other loads when switching.

### Added
- Newsletter unsubscribe through signed links, with RFC 8058 one-click headers in every email and a `NewsletterUnsubscribe` component reachable from the subscribe form and the footer.
- Pause control for the moving skill rows (WCAG 2.2.2).
- The service worker keeps visited pages for offline use.
- Security headers on every response; per-IP rate limits and server-side validation on public API routes.
- Playwright suite rewritten: home sections, header, every page in English and Spanish, contact/unsubscribe/search flows.

### Removed
- The `/experience` page. It now permanently redirects to `/#career`, where every role is listed.
- The old `public/images/*-og.webp` share images.

### Security
- Blog notification endpoint requires `NEWSLETTER_SECRET` (it was open), escapes its input and skips unsubscribed contacts.
- Next.js 15.5.28 (GHSA-2xp9-vwfh-vxw4 and cache poisoning advisories) and sharp 0.35.5.
- Unsubscribing requires proof of the mailbox (HMAC token) instead of just an address.

### Upgrade notes
- Set `NEWSLETTER_SECRET` in every Vercel environment and as a GitHub Actions secret. Without it, post notifications and unsubscribing are disabled by design.

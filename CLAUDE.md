# Prompt Advisers — Claude Instructions

This repo is a **single-page marketing website** (static `index.html` + `styles.css`) with Playwright E2E tests.

Primary business goal: **grow qualified traffic and increase clickthrough/conversion** to “Get in touch” and form submissions, while preserving a premium, modern brand feel.

## Non-negotiables (must not break)

- **Do not break Playwright tests** in `prompt-advisers/tests/website.spec.js`.
- **Keep the site fast**: avoid adding heavy JS/frameworks; prefer semantic HTML + CSS; use progressive enhancement.
- **Accessibility is a feature**: everything must remain usable with keyboard + screen readers; honor reduced-motion preferences.

### Locked content/selectors (tests depend on these)

If you change any of the following, you must update tests accordingly (prefer not to change unless there’s a clear reason):

- **Document title** must remain: `Prompt Advisers`
- **Hero heading (`h1`) must include**:
  - `We help companies`
  - `think`
  - `with AI`
- **Nav**
  - `.wordmark` text: `Prompt Advisers`
  - `.nav-link` text: `Get in touch`
  - `.nav-link` `href`: `#contact`
- **Metrics**
  - `.card-2 .metric`: `50+`
  - `.card-3 .metric`: `3x`
  - `.card-6 .metric`: `98%`
- **Services present** (visible text in `.service-name`):
  - `Strategy`, `Prompt Design`, `Implementation`, `Training`
- **Contact section**
  - `#contact` exists and is visible
  - Inputs with placeholders: `Name`, `Email`
  - Textarea placeholder: `What are you working on?`
  - Submit button: `button[type="submit"]` text `Send`
  - Name + Email inputs remain `required`
  - `.contact-email` text: `hello@promptadvisers.com`
- **Statement tagline** contains:
  - `Not another AI vendor`
  - `A thinking partner`
- **Bento labels**
  - `.card-1[data-label="What we do"]`
  - `.card-4[data-label="Our belief"]`
- **Footer** contains: `© 2025 Prompt Advisers`

## How to run

From `prompt-advisers/`:

- **Install**: `npm install`
- **Run locally**: `npm run serve` (serves on `http://localhost:3000`)
- **Run tests**: `npm test`
- **Run tests headed**: `npm run test:headed`

## What “world-class marketing site” means here

Optimize for:

- **Traffic**: technical SEO, indexability, strong information scent, sharable previews (OG/Twitter), fast Core Web Vitals.
- **Clickthrough**: clear value proposition, proof, specific outcomes, obvious next step, strong CTAs, frictionless contact.
- **Trust**: precise claims, credible proof (case studies/logos/testimonials), transparent process, sharp copy.

## SEO & discoverability checklist (do first when improving)

- **Metadata**
  - Add/maintain: `meta name="description"`, canonical URL, Open Graph + Twitter cards, theme color.
  - Use a single, keyword-aware `title` (must stay `Prompt Advisers` unless tests are updated).
- **Structured data**
  - Add JSON-LD for Organization/LocalBusiness (as appropriate), plus WebSite.
- **Indexability**
  - Add `robots.txt` + `sitemap.xml` when hosting supports it.
  - Ensure internal links are crawlable; avoid hiding key content behind JS.
- **Semantic HTML**
  - One `h1`. Use logical heading structure (`h2`/`h3`) for sections.
- **Content strategy (traffic)**
  - Create dedicated pages for high-intent terms (e.g., “AI strategy consulting”, “prompt engineering training”) instead of stuffing one page.
  - Add “proof pages”: case studies, playbooks, and a clear services page to rank for intent.

## Conversion & UX principles (clickthrough)

- **Above the fold**: value proposition + who it’s for + what outcome + primary CTA.
- **Reduce friction**:
  - Make email clickable (`mailto:`) and consider a secondary CTA (calendar link) if available.
  - The form should provide clear success/error states (client-side validation is fine; do not block submission without feedback).
- **Message match**:
  - CTAs should match visitor intent (e.g., “Book a 20‑minute intro” vs “Send”); if you change button text, update tests.
- **Social proof**
  - Prefer specific proof: metrics with context, client logos, quotes, short case study snapshots.
- **Clarity over cleverness**
  - Beautiful is good; comprehension is better. Avoid vague claims and buzzwords.

## Performance budgets (Core Web Vitals)

- **JS**: keep to “micro-interactions only”; no unnecessary libraries.
- **Fonts**: minimize external font requests; consider self-hosting and `font-display: swap`.
- **Images**: always provide explicit dimensions; compress; use modern formats; lazy-load below the fold.
- **CSS**: keep selectors simple; avoid expensive effects on scroll; be careful with large blurs/backdrop-filters.
- **Motion**: honor `prefers-reduced-motion` by disabling parallax/animated glow/auto animations.

## Accessibility (must-have)

- Use semantic landmarks: `header/nav/main/footer`.
- Ensure **visible focus states** and full keyboard navigation.
- Forms must have proper labels (placeholders can remain for tests, but labels should exist for a11y).
- Maintain sufficient color contrast.
- Any “clickable card” must be reachable/operable via keyboard (use a `<button>`/`<a>` or add correct roles + key handlers).

## Engineering conventions for this repo

- Keep it **static-first**: HTML + CSS; vanilla JS only when needed.
- Keep JS in its own file if it grows (avoid large inline scripts).
- Prefer adding content with **stable selectors** (tests rely on existing selectors; add new ones carefully).
- When changing copy that affects tests, update tests in the same PR.

## Working style (how Claude should operate)

- Before editing, identify the intended outcome: **traffic**, **clickthrough**, or **trust**.
- Propose 1–3 changes with the **highest expected impact** and lowest risk.
- After edits, ensure `npm test` passes.
- When adding any tracking/analytics hooks, do **not** hardcode secrets/keys; use placeholders and document where to configure them.



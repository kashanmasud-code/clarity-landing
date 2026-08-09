# Clarity — Landing Page Spec

Clarity is a spreadsheet-replacement SaaS for mid-sized businesses. This doc is the build spec for the marketing landing page: structure, content, dark-mode design system, file architecture, and technical rules. Build against this file — don't invent sections or deviate from the rules below without updating this doc first.

## 1. File Architecture (non-negotiable)

```
clarity-landing/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── main.js
└── assets/
    └── (icons, images, favicon)
```

- **No inline styles.** No `style=""` attributes anywhere in HTML.
- **No inline scripts.** No `<script>` blocks in HTML beyond a single `<script src="js/main.js" defer></script>` before `</body>`.
- **No CSS frameworks** (no Tailwind CDN, no Bootstrap). Hand-written CSS only, using custom properties.
- **No JS frameworks.** Vanilla JS only. No build step, no bundler, no npm dependencies. Must run by opening `index.html` directly or via a static server.
- One HTML file. One CSS file. One JS file. Do not fragment further unless the project grows past this single page.

## 2. Page Structure — 9 Sections in Order

1. **Nav** — logo/wordmark left, links center/right (Product, Pricing, Customers), CTA button ("Start free trial") far right. Sticky on scroll, becomes opaque/blurred background after scroll past hero.
2. **Hero** — headline, subheadline, primary CTA + secondary CTA ("Watch demo" or similar), supporting visual (product screenshot or abstract UI mockup).
3. **Social proof** — logo strip of 5–7 customer/partner logos, under a small label like "Trusted by finance teams at". Muted/grayscale treatment.
4. **Features (4)** — grid of 4 cards, each: icon, title, 1–2 sentence description. Equal height, equal weight — no card visually dominant.
5. **How it works (3 steps)** — numbered horizontal or vertical sequence: Connect your data → Build your model → Share with your team (placeholder wording, adjust to actual product). Each step: number, title, short description.
6. **Testimonials (3)** — 3 cards: quote, name, title + company, avatar (or initials fallback). Equal-width, same layout.
7. **Pricing (3 tiers)** — Starter, Pro, Enterprise. Pro is visually emphasized (highlighted border/elevated card, "Most popular" badge). Each tier: name, price, billing cadence, feature list, CTA button.
8. **Final CTA** — full-width band, single headline + one CTA button. Highest contrast section on the page to close the pitch.
9. **Footer** — logo, short tagline, link columns (Product, Company, Resources, Legal), social icons, copyright line.

Each section is a `<section>` with a unique `id` matching its name (`#nav`, `#hero`, `#social-proof`, `#features`, `#how-it-works`, `#testimonials`, `#pricing`, `#final-cta`, `#footer`) for anchor-linking and QA reference.

## 3. Design System — Strict Dark Mode

**There is no light mode.** Do not add a theme toggle, do not respect `prefers-color-scheme: light`, do not ship a light palette "just in case." The page is dark, full stop.

### Color tokens (define in `:root`, no exceptions)

```css
:root {
  --bg-primary: #0a0a0f;
  --bg-secondary: #12121a;
  --bg-elevated: #1a1a24;
  --border-subtle: #26262f;
  --border-default: #33333f;

  --text-primary: #f5f5f7;
  --text-secondary: #a1a1ad;
  --text-muted: #6b6b76;

  --accent: #6366f1;
  --accent-hover: #7c7ff0;
  --accent-text: #ffffff;

  --success: #34d399;
  --warning: #fbbf24;
  --danger: #f87171;
}
```

- `--bg-primary` is the page background. Never pure black (`#000`) — it's harsh under long reading. Never pure white text on it either — use `--text-primary` (#f5f5f7).
- Every color used anywhere in CSS must reference a token. No hardcoded hex values in component rules.
- Minimum contrast: body text on background ≥ 4.5:1 (WCAG AA). Verify `--text-secondary` and `--text-muted` against `--bg-primary` before finalizing — muted text is the most common accessibility failure on dark UIs.
- The Pro pricing tier is the only element allowed a gradient or glow accent. Don't decorate multiple sections with the same "highlight" trick or it stops meaning anything.

### Typography

- One typeface family for everything, system-stack first: `font-family: -apple-system, "Segoe UI", Inter, sans-serif;` (swap in a webfont only if self-hosted — no Google Fonts CDN call, it's a render-blocking external request).
- Type scale (rem-based, define as custom properties): `--fs-sm: 0.875rem; --fs-base: 1rem; --fs-lg: 1.25rem; --fs-xl: 1.5rem; --fs-2xl: 2rem; --fs-3xl: 3rem;`
- Hero headline uses `--fs-3xl`, section headings use `--fs-2xl`. Never skip more than one step in the scale between adjacent text elements.
- Line height: 1.5 for body copy, 1.1–1.2 for headings.

### Spacing

- 8px base unit. All padding/margin/gap values are multiples of 8px (`--space-1: 0.5rem` through `--space-8: 4rem` etc). No arbitrary values like `13px` or `22px`.
- Section vertical padding: minimum `--space-8` (4rem, i.e. 64px) top and bottom on desktop, `--space-6` on mobile.

## 4. Technical Rules

### HTML
- Semantic elements only: `<nav>`, `<section>`, `<header>`, `<footer>`, `<button>`, `<article>` for cards. No `<div>` soup where a semantic tag exists.
- One `<h1>` on the page (hero headline). Section headings are `<h2>`. Card titles inside sections are `<h3>`. Never skip heading levels.
- Every `<img>` has `alt`. Decorative images get `alt=""`, not omitted `alt`.
- All interactive elements (`nav` links, CTA buttons, pricing buttons) are real `<a>` or `<button>` elements — never a `<div onclick>`.

### CSS
- Mobile-first. Base styles are the small-screen layout; `@media (min-width: …)` layers on desktop enhancements. Breakpoints: `640px` (tablet), `1024px` (desktop).
- Layout via Flexbox and CSS Grid only. No floats, no absolute-positioning hacks for layout (fine for decorative elements only).
- BEM-style class naming: `.pricing-card`, `.pricing-card__title`, `.pricing-card--featured`. No ID selectors for styling — IDs are reserved for anchors/JS hooks.
- No `!important` outside of a documented, single-use override.
- Transitions on interactive elements only (buttons, nav links, cards on hover): `transition: 150ms ease;` max. No animation on page load beyond a single optional fade-in on the hero.

### JS (vanilla, `js/main.js`)
- Scope: mobile nav toggle, smooth-scroll for anchor links, sticky-nav background swap on scroll, pricing toggle (monthly/annual) if included, testimonial carousel if more than 3 cards ever get added (not needed at 3 — static grid is correct for this spec).
- No global leakage: wrap everything in an IIFE or use `type="module"` with local scope.
- Use `addEventListener`, never inline `onclick` attributes.
- Guard all `querySelector` results before use (`if (!el) return;`) — don't assume DOM nodes exist.
- No external JS libraries (no jQuery, no GSAP, no Alpine). If an interaction needs more than ~30 lines of vanilla JS, cut the interaction, don't add a dependency.

### Performance & accessibility baseline
- All images lazy-loaded (`loading="lazy"`) except the hero visual.
- Focus states are visible on every interactive element — never `outline: none` without a replacement focus style.
- `prefers-reduced-motion: reduce` disables the hero fade-in and any hover transitions beyond instant color swap.
- Page must be usable with JS disabled: nav links, anchor scrolling (native), and all content must render — JS only enhances (mobile menu toggle, smooth scroll), it never gates content.

## 5. Content Placeholders (fill in before ship)

- Company/product name: Clarity
- One-line positioning: "The spreadsheet replacement for teams that outgrew spreadsheets."
- Pricing: Starter ($/mo, per-seat cap), Pro ($/mo, "Most popular"), Enterprise ("Contact sales")
- Testimonial sourcing: 3 real or representative customer quotes with name/title/company
- Logo strip: 5–7 placeholder or real customer logos

## 6. Definition of Done

- [ ] All 9 sections present in the order specified, each with correct `id`
- [ ] Zero inline styles, zero inline scripts
- [ ] Only dark palette present in CSS — no light-mode tokens or media query
- [ ] Passes contrast check on all text/background pairs
- [ ] Fully responsive at 375px, 768px, 1440px
- [ ] Functions with JS disabled (content-complete, nav still clickable)
- [ ] No console errors, no external CDN dependencies

# COVA — Good coffee. Better moments.

A responsive, independent website concept for COVA Specialty Coffee, built by Muhammad Hamid. This is a speculative private preview, not an official COVA website or a commissioned brand collaboration.

## Run locally

Requires Node.js 22 or later. No dependency installation is needed.

```sh
npm run build
npm run preview
```

Open `http://127.0.0.1:8080`. Edit the source and run the build again to update the preview.

```sh
npm run check
npm test
```

For canonical URLs and a sitemap on a private deployment:

```sh
SITE_ORIGIN=https://your-private-preview.example npm run build
```

Noindex, robots blocking and the prototype notice remain enabled. Do not remove these or submit the sitemap until the café approves a production launch.

## Pages

| Route | Experience |
| --- | --- |
| `/` | Editorial homepage, featured collection, coffee, matcha, kitchen, menu, builder, lifestyle and location |
| `/menu/` | Searchable 29-drink historical menu with category filters and product dialogs |
| `/coffee/` | Coffee story, slow bar discovery and drink builder |
| `/matcha/` | Interactive matcha variants and a menu initially filtered to matcha |
| `/kitchen/` | Food-focused editorial concept and current-menu contact actions |
| `/story/` | Neighborhood story, concept moodboard gallery and FAQs |
| `/visit/` | Address, telephone, Google Maps directions and FAQs |
| `/privacy/` | Independent concept, photography, historical data and privacy notes |

A dedicated 404 page is also generated.

## What works

- Menu category filtering and case-insensitive search; combined filters, empty state and reset.
- Shareable `/menu/?category=matcha&q=...` filter URLs.
- Accessible native product, navigation, photo and drink-review dialogs with Escape dismissal and focus return.
- Native swipe / scroll-snap featured collection, previous/next controls and progress.
- Matcha selection updates the name, editorial copy, background accent and detail action. The same explicitly illustrative image remains in place; no flavor-specific photographs are fabricated.
- Drink builder with supported hot/iced variants, correct archived base prices, disabled unsupported temperatures, review and reset.
- Café-wide add-ons are documented but not selectable: applicability and current charges have not been verified per drink.
- Native FAQ disclosures, functional telephone, Instagram and Maps links.

No orders, payments, booking requests or customer data are sent. No backend, staff dashboard or WhatsApp integration is implied.

## Design and motion

- Forest `#30483C`, ivory `#F3F3EA`, cream `#EAE8D7`, sage `#739886`, selective lavender `#DDD8F0`.
- Self-hosted Fraunces display and Manrope interface typography.
- Sculpted navigation tab, real SVG concave masks, diagonal notches and connected compositions across the hero, coffee and kitchen sections.
- Separately composed, centered mobile layouts, native horizontal discovery and responsive local WebP imagery.
- CSS hero typography / media entrances, IntersectionObserver one-time reveals, native page transitions, subtle supported desktop image parallax, hover states, menu filtering and matcha Web Animations transitions.
- Motion preference support in both CSS and JavaScript. No animation library, scroll hijacking or splash loader.

## Source map

- `src/data.js`: business information, verification status, historical menu, media, customization applicability and production structured-data preparation.
- `src/components.js`: accessible shared components and sculpted SVG geometry.
- `src/pages.js`: server-rendered page compositions and metadata.
- `public/app.js`: progressive client interactions.
- `public/styles.css`: layered visual system and responsive layouts.
- `scripts/build.mjs`: dependency-free static generation into `dist/`.
- `scripts/check.mjs`: syntax, internal assets / links, semantic and noindex checks.
- `scripts/content.test.mjs`: menu, search, price, applicability, escaping and schema tests.

## Verification

Build and static checks pass. Seven Node tests pass. Browser interactions were exercised in Chromium; the homepage was checked at 320, 360, 375, 390, 393, 414, 430, 768, 1024, 1280, 1440 and 1920px, and all supporting pages were swept through the same widths. A decorative coffee illustration overflow was fixed. Steady layouts and headings showed no remaining horizontal clipping in the inspected cases.

Mobile navigation opening, keyboard focus and Escape, menu search/filter/empty/reset, product dialogs, matcha switching, collection navigation, gallery and builder pricing/reset/unsupported-temperature behavior were checked in the browser. Phone and Maps destinations were inspected without making calls or submitting anything. See [the QA record](docs/QA.md) for practical limits.

Lighthouse scores, real-user Core Web Vitals and physical-device performance were not measured. This is not a claim of WCAG certification or field performance. The browser’s own extension produced unrelated console messages; no application-origin console errors were observed in the inspected flows.

## Assets and business confirmation

See [the asset inventory](docs/ASSET_INVENTORY.md) for local sources, licensing, dimensions, section usage and replacement requirements.

Before an official launch, obtain:

- Authorized original COVA logo, drink, kitchen, café and seasonal media.
- Business approval of the concept and all copy.
- Current menu prices, availability, ingredients, serving sizes and allergens.
- Per-drink customization and add-on applicability / charges.
- Confirmed hours, contact details, official domain and WhatsApp availability if desired.

The address and phone were corroborated against the linked directory. The supplied research remains the source for historical menu data; direct original menu and social asset retrieval was unavailable. No testimonial, rating, origin, roast, nutrition or current seasonal-product claims were invented.

The text wordmark is a typographic placeholder, not the original logo. Stock photography is visibly identified as concept imagery, never asserted to show actual COVA drinks or premises.

`createLocalBusinessSchema()` prepares accurate basic `CafeOrCoffeeShop` data for a future approved domain. It is not emitted by this prototype and includes no unconfirmed hours or aggregate ratings. Production ordering, analytics, automation and customer-data handling require separate implementation and approval.

## Preview images

![Desktop preview](docs/previews/desktop.jpg)

![Mobile preview](docs/previews/mobile.jpg)

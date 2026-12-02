import { mkdir, readFile, rm, cp, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pageConfig } from '../src/pages.js';
import { business } from '../src/data.js';
import { escapeHTML, footer, galleryDialog, header, icon, productDialog, svgDefinitions } from '../src/components.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const out = resolve(root, 'dist');
const origin = (process.env.SITE_ORIGIN || '').replace(/\/$/, '');
const date = business.researchDate;
await rm(out, { recursive: true, force: true });
await mkdir(out, { recursive: true });
await cp(resolve(root, 'public'), out, { recursive: true });
await cp(resolve(root, 'src/data.js'), resolve(out, 'data.js'));
await cp(resolve(root, 'src/components.js'), resolve(out, 'components.js'));

function html(route, config, { is404 = false } = {}) {
  return `<!doctype html>
<html lang="en"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#30483C"><meta name="robots" content="noindex,nofollow,noarchive"><title>${escapeHTML(config.title)} | COVA Concept</title><meta name="description" content="${escapeHTML(config.description)}"><meta property="og:type" content="website"><meta property="og:title" content="${escapeHTML(config.title)} | COVA Concept"><meta property="og:description" content="${escapeHTML(config.description)}">${origin ? `<meta property="og:url" content="${origin}${route}"><link rel="canonical" href="${origin}${route}">` : ''}<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="preload" href="/fonts/fraunces-1.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/manrope-2.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/fonts/fonts.css"><link rel="stylesheet" href="/styles.css"><script type="module" src="/app.js"></script></head><body class="${route === '/' ? 'page-home' : 'page-interior'}"><a class="skip-link" href="#main-content">Skip to content</a>${svgDefinitions()}<div id="header-sentinel" aria-hidden="true"></div><div class="site-shell">${header(route)}<main id="main-content" tabindex="-1">${config.render()}</main>${footer()}</div>${productDialog()}${galleryDialog()}<dialog class="product-dialog review-dialog" id="builder-review" aria-labelledby="review-title"><div class="dialog-inner"><button class="icon-button dialog-close" data-close-dialog aria-label="Close cup review">${icon('close')}</button><p class="eyebrow">YOUR CUP, CONSIDERED</p><h2 id="review-title">A good little<br><em>choice.</em></h2><h3 data-review-name></h3><p class="review-price" data-review-price></p><p data-review-note></p><p class="fine-print">Current prices, add-ons, ingredients and availability need confirmation with the café.</p><div class="button-row"><button class="button" data-close-dialog>Keep exploring ${icon('arrow')}</button><a class="text-link" href="${business.telephone}">Ask COVA ${icon('phone')}</a></div></div></dialog><noscript><div class="noscript-note">The menu is available below. Enable JavaScript for search, drink details and the drink builder.</div></noscript></body></html>`;
}

for (const [route, config] of Object.entries(pageConfig)) {
  const path = resolve(out, route.slice(1), 'index.html');
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, html(route, config));
}
await writeFile(resolve(out, '404.html'), html('/404/', {
  title: 'A little detour', description: 'This page could not be found. Return to the COVA website concept.',
  render: () => `<section class="page-intro error-page"><p class="eyebrow">A LITTLE DETOUR · 404</p><h1>Let’s find<br><em>your way back.</em></h1><p>This page isn’t on the menu.</p><a class="button" href="/">Back to COVA ${icon('arrow')}</a></section>`,
}, { is404: true }));

if (origin) await writeFile(resolve(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${Object.keys(pageConfig).map(route=>`<url><loc>${origin}${route}</loc><lastmod>${date}</lastmod></url>`).join('')}</urlset>`);
console.log(`Built ${Object.keys(pageConfig).length} static pages and a 404 page. Prototype noindex protection is enabled.`);

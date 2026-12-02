import { business, categories, currency, media, products, verification } from './data.js';

export const escapeHTML = value => String(value).replace(/[&<>"']/g, s => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[s]));
export const icon = (name, cls = '') => `<svg class="icon ${cls}" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;
export const svgDefinitions = () => `<svg class="svg-definitions" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs>
  <symbol id="icon-arrow" viewBox="0 0 24 24"><path d="M5 19 19 5M5 5h14v14"/></symbol>
  <symbol id="icon-next" viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></symbol>
  <symbol id="icon-prev" viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></symbol>
  <symbol id="icon-close" viewBox="0 0 24 24"><path d="m6 6 12 12M6 18 18 6"/></symbol>
  <symbol id="icon-menu" viewBox="0 0 24 24"><path d="M4 8h16M4 16h16"/></symbol>
  <symbol id="icon-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 5 5"/></symbol>
  <symbol id="icon-pin" viewBox="0 0 24 24"><path d="M19 10c0 6-7 11-7 11S5 16 5 10a7 7 0 1 1 14 0Z"/><circle cx="12" cy="10" r="2.5"/></symbol>
  <symbol id="icon-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></symbol>
  <symbol id="icon-phone" viewBox="0 0 24 24"><path d="m7 3-3 2c-2 7 8 17 15 15l2-3-5-3-2 2a14 14 0 0 1-6-6l2-2-3-5Z"/></symbol>
  <clipPath id="sculpt-hero" clipPathUnits="objectBoundingBox"><path d="M.045 0H.955Q1 0 1 .05V.76Q1 .8 .955 .8H.79Q.75 .8 .75 .85V.95Q.75 1 .705 1H.045Q0 1 0 .95V.05Q0 0 .045 0Z"/></clipPath>
  <clipPath id="sculpt-story" clipPathUnits="objectBoundingBox"><path d="M.04 0H.96Q1 0 1 .04V.96Q1 1 .96 1H.31Q.29 1 .27 .97L.19 .85Q.175 .83 .15 .83H.04Q0 .83 0 .79V.04Q0 0 .04 0Z"/></clipPath>
  <clipPath id="sculpt-food" clipPathUnits="objectBoundingBox"><path d="M.04 0H.96Q1 0 1 .05V.95Q1 1 .95 1H.05Q0 1 0 .95V.27Q0 .23 .04 .23H.13Q.17 .23 .19 .2L.29 .04Q.31 0 .35 0Z"/></clipPath>
</defs></svg>`;

export function image(key, { className = '', eager = false, sizes = '(max-width: 680px) 100vw, 50vw' } = {}) {
  const m = media[key];
  return `<img class="${className}" src="/assets/${m.file}.webp" srcset="/assets/${m.file}-640.webp 640w, /assets/${m.file}.webp 1500w" sizes="${sizes}" alt="${escapeHTML(m.alt)}" width="1500" height="${['iced','detail'].includes(key) ? 2250 : 1000}" ${eager ? 'fetchpriority="high" loading="eager"' : 'loading="lazy"'} decoding="async">`;
}

export const stamp = (text = 'THE ART OF SLOWING DOWN') => `<div class="brand-stamp" aria-label="${text}"><svg viewBox="0 0 120 120" aria-hidden="true"><defs><path id="stamp-${text.length}" d="M60 60m-45 0a45 45 0 1 1 90 0a45 45 0 1 1-90 0"/></defs><text><textPath href="#stamp-${text.length}" textLength="277">${text} · COVA · </textPath></text></svg><span>c.</span></div>`;

export function header(route) {
  const nav = [['/', 'Home'], ['/menu/', 'Our menu'], ['/coffee/', 'The coffee'], ['/kitchen/', 'The kitchen'], ['/story/', 'Our story'], ['/visit/', 'Visit us']];
  return `<div class="concept-rail"><span>AN INDEPENDENT COVA WEBSITE CONCEPT</span><a href="/privacy/#concept">About this preview</a></div>
  <header class="site-header ${route === '/' ? 'header-home' : ''}">
    <a class="wordmark" href="/" aria-label="COVA Specialty Coffee home">cova<span>SPECIALTY COFFEE</span></a>
    <nav class="desktop-nav" aria-label="Main navigation">${nav.map(([href,label]) => `<a href="${href}" ${route === href ? 'aria-current="page"' : ''}>${label}</a>`).join('')}</nav>
    <a class="button small header-cta" href="/menu/">Explore menu ${icon('arrow')}</a>
    <button class="menu-toggle icon-button" aria-label="Open navigation" aria-haspopup="dialog" data-open-nav>${icon('menu')}</button>
  </header>
  <dialog class="nav-dialog" id="navigation-dialog" aria-labelledby="navigation-title"><div class="nav-dialog-top"><span class="wordmark">cova</span><button class="icon-button" data-close-dialog aria-label="Close navigation">${icon('close')}</button></div><h2 id="navigation-title" class="sr-only">Main navigation</h2><nav aria-label="Mobile navigation">${nav.map(([href,label]) => `<a href="${href}" ${route === href ? 'aria-current="page"' : ''}>${label}${icon('arrow')}</a>`).join('')}</nav><a class="button light" href="${business.maps}" target="_blank" rel="noopener noreferrer">Get directions ${icon('pin')}</a><p>DHA Phase 1 · Rawalpindi</p></dialog>`;
}

export function footer() {
  return `<footer class="footer"><div class="footer-top"><p class="eyebrow">THERE’S A LITTLE COVA IN EVERY DAY</p><h2>Your next good moment<br><em>starts here.</em></h2><div class="button-row"><a class="button light" href="/menu/">Explore the menu ${icon('arrow')}</a><a class="text-link pale" href="${business.maps}" target="_blank" rel="noopener noreferrer">Get directions ${icon('arrow')}</a></div></div><div class="footer-middle"><a class="footer-wordmark" href="/" aria-label="COVA home">cova<span>Specialty coffee. Everyday moments.</span></a><div><p class="eyebrow">FIND YOUR LITTLE ESCAPE</p><address>${business.address}</address></div><div class="footer-links"><a href="${business.telephone}">${business.phone}</a><a href="${business.instagram}" target="_blank" rel="noopener noreferrer">Instagram ${icon('arrow')}</a><a href="/visit/#faq">A few good answers</a></div></div><div class="footer-bottom"><span>Independent concept by <a href="https://itshamid.com" target="_blank" rel="noopener noreferrer">Muhammad Hamid</a></span><span>Concept photography · Historical menu</span><a href="/privacy/">Privacy & preview notes</a></div></footer>`;
}

export function menuRow(product) {
  const category = categories.find(c => c.id === product.category);
  return `<button class="menu-item" type="button" data-product="${product.id}" aria-label="View ${escapeHTML(product.name)}, archived price PKR ${currency(product.price)}"><span class="menu-item-copy"><span class="menu-item-name">${escapeHTML(product.name)}</span><span class="menu-item-category">${category.name}${product.temperatures ? ' · Hot or iced' : ''}</span></span><span class="menu-item-price"><span class="sr-only">Archived PKR </span>${currency(product.price)}</span><span class="menu-item-action">${icon('plus')}</span></button>`;
}

export function menuExperience({ preview = false } = {}) {
  return `<div class="menu-experience" data-menu data-preview="${preview}"><div class="menu-toolbar"><div class="menu-categories" role="group" aria-label="Filter drinks by category">${categories.map((c, i) => `<button class="category-button ${i === 0 ? 'active' : ''}" aria-pressed="${i === 0}" data-category="${c.id}">${c.name}</button>`).join('')}</div><label class="search-field">${icon('search')}<span class="sr-only">Search the drink menu</span><input type="search" name="menu-search" placeholder="Find your next favorite" autocomplete="off" maxlength="100" data-search></label></div><div class="menu-status"><p data-results-count role="status" aria-live="polite">${preview ? 'A taste of the menu' : `${products.length} drinks to discover`}</p><span>ARCHIVED PRICES · PKR</span></div><div class="menu-results" data-results>${(preview ? products.filter(p=>p.featured).slice(0,6) : products).map(menuRow).join('')}</div><div class="menu-empty" data-empty hidden><p class="empty-title">No sips found.</p><p>Try another drink name or explore all categories.</p><button class="button" data-reset-menu>Show all drinks ${icon('arrow')}</button></div><p class="fine-print menu-pricing">${verification.prices}</p>${preview ? '<a class="text-link" href="/menu/">Discover the full menu '+icon('arrow')+'</a>' : ''}</div>`;
}

export const productDialog = () => `<dialog class="product-dialog" id="product-dialog" aria-labelledby="product-title"><div class="dialog-inner"><button class="icon-button dialog-close" data-close-dialog aria-label="Close drink details">${icon('close')}</button><p class="eyebrow" id="product-category"></p><div class="dialog-cup" aria-hidden="true"><span></span></div><h2 id="product-title"></h2><p class="product-price" id="product-price"></p><p class="price-caption">Archived menu price · PKR</p><p id="product-note"></p><p class="fine-print">Ingredients, allergens and current availability need confirmation with the café.</p><div class="button-row"><a class="button" href="/#build-your-cova">Build your COVA ${icon('arrow')}</a><a class="text-link" href="${business.telephone}">Ask the café</a></div></div></dialog>`;

export const galleryDialog = () => `<dialog class="gallery-dialog" id="gallery-dialog" aria-labelledby="gallery-title"><button class="icon-button dialog-close" data-close-dialog aria-label="Close photograph">${icon('close')}</button><img id="gallery-image" alt="" width="1500" height="1000"><div class="gallery-caption"><h2 id="gallery-title">A moment of inspiration</h2><p>${verification.photos}</p></div></dialog>`;

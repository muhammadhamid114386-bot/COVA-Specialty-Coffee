import { business, categories, currency, customization, filterProducts, matchaVariants, media, products, resolveDrink, verification } from '/data.js';
import { menuRow } from '/components.js';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const q = (selector, root = document) => root.querySelector(selector);
const qa = (selector, root = document) => [...root.querySelectorAll(selector)];

let lastDialogTrigger;
function openDialog(dialog, trigger = document.activeElement) {
  lastDialogTrigger = trigger;
  dialog.showModal();
  document.documentElement.classList.add('dialog-open');
}
qa('dialog').forEach(dialog => {
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('dialog-open');
    lastDialogTrigger?.focus({ preventScroll: true });
  });
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
  });
});
qa('[data-close-dialog]').forEach(button => button.addEventListener('click', () => button.closest('dialog').close()));
q('[data-open-nav]')?.addEventListener('click', event => openDialog(q('#navigation-dialog'), event.currentTarget));

function showProduct(id, trigger) {
  const product = products.find(p => p.id === id);
  if (!product) return;
  const category = categories.find(c => c.id === product.category);
  q('#product-category').textContent = category.name;
  q('#product-title').textContent = product.name;
  q('#product-price').textContent = currency(product.price);
  q('#product-note').textContent = product.temperatures
    ? `Listed as hot or iced in the archived menu. ${verification.prices}`
    : verification.prices;
  q('#product-dialog').dataset.category = product.category;
  openDialog(q('#product-dialog'), trigger);
}
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-product]');
  if (trigger) showProduct(trigger.dataset.product, trigger);
  const variant = event.target.closest('[data-matcha-details]');
  if (variant) showProduct(variant.dataset.matchaDetails, variant);
});

qa('[data-menu]').forEach(root => {
  const isPreview = root.dataset.preview === 'true';
  const params = new URLSearchParams(location.search);
  const requested = params.get('category') || (location.pathname === '/matcha/' ? 'matcha' : 'all');
  let category = categories.some(c => c.id === requested) ? requested : 'all';
  let query = params.get('q')?.slice(0, 100) || '';
  const input = q('[data-search]', root);
  input.value = query;
  const render = (updateURL = false) => {
    let found = filterProducts({ category, query });
    const total = found.length;
    if (isPreview && category === 'all' && !query.trim()) found = products.filter(p => p.featured).slice(0, 6);
    q('[data-results]', root).innerHTML = found.map(menuRow).join('');
    q('[data-empty]', root).hidden = total !== 0;
    q('[data-results-count]', root).textContent = isPreview && category === 'all' && !query.trim()
      ? 'A taste of the menu'
      : `${total} ${total === 1 ? 'drink' : 'drinks'} to discover`;
    qa('[data-category]', root).forEach(button => {
      const active = button.dataset.category === category;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (updateURL && location.pathname === '/menu/') {
      const url = new URL(location.href);
      category === 'all' ? url.searchParams.delete('category') : url.searchParams.set('category', category);
      query ? url.searchParams.set('q', query) : url.searchParams.delete('q');
      history.replaceState(null, '', url);
    }
  };
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-category]');
    if (button) {
      category = button.dataset.category;
      render(true);
      if (!reducedMotion.matches) q('[data-results]', root).animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'translateY(0)'}],{duration:220,easing:'ease-out'});
      if (!reducedMotion.matches && matchMedia('(max-width: 680px)').matches) button.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
    if (event.target.closest('[data-reset-menu]')) {
      category = 'all'; query = ''; input.value = ''; render(true); input.focus();
    }
  });
  input.addEventListener('input', () => { query = input.value; render(true); });
  render();
});

qa('[data-matcha]').forEach(root => {
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-matcha-variant]');
    if (!button) return;
    const variant = matchaVariants.find(v => v.id === button.dataset.matchaVariant);
    const product = products.find(p => p.id === variant.id);
    root.dataset.tone = variant.tone;
    qa('[data-matcha-variant]', root).forEach(b => {
      b.classList.toggle('active', b === button);
      b.setAttribute('aria-pressed', String(b === button));
    });
    q('[data-matcha-name]', root).textContent = variant.title;
    q('[data-matcha-description]', root).textContent = variant.note;
    q('[data-matcha-product]', root).textContent = product.name;
    q('[data-matcha-details]', root).dataset.matchaDetails = product.id;
    if (!reducedMotion.matches) {
      q('.matcha-selected', root).animate([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'translateY(0)'}],{duration:350,easing:'ease-out'});
      q('.matcha-art figure', root).animate([{transform:'rotate(-2deg) scale(.97)'},{transform:'rotate(0deg) scale(1)'}],{duration:500,easing:'cubic-bezier(.2,.7,.3,1)'});
    }
  });
});

qa('[data-builder]').forEach(root => {
  const form = q('[data-builder-form]', root);
  const base = q('[data-drink-base]', root);
  let selected;
  const update = () => {
    const drink = customization.drinks.find(d => d.id === base.value);
    const controls = qa('input[name="temperature"]', root);
    controls.forEach(input => {
      input.disabled = !Object.hasOwn(drink.choices, input.value);
      input.closest('label').classList.toggle('unavailable', input.disabled);
    });
    if (!controls.some(input => input.checked && !input.disabled)) controls.find(input => !input.disabled).checked = true;
    const temperature = controls.find(input => input.checked).value;
    selected = resolveDrink(drink.id, temperature);
    const display = `${temperature} ${selected.name.replace(/^Iced /, '')}`;
    q('[data-drink-summary]', root).textContent = display;
    q('[data-drink-price]', root).textContent = currency(selected.price);
    q('[data-cup]', root).dataset.temperature = temperature;
    q('[data-cup]', root).dataset.drink = selected.category;
    q('[data-drink-summary-note]', root).textContent = 'Just as it comes. Add-ons need café confirmation.';
  };
  form.addEventListener('change', update);
  form.addEventListener('reset', () => requestAnimationFrame(update));
  form.addEventListener('submit', event => {
    event.preventDefault();
    q('[data-review-name]').textContent = q('[data-drink-summary]', root).textContent;
    q('[data-review-price]').textContent = `PKR ${currency(selected.price)} · archived base price`;
    q('[data-review-note]').textContent = verification.ordering;
    openDialog(q('#builder-review'), event.submitter);
  });
  update();
});

const collection = q('[data-collection]');
if (collection) {
  const prev = q('[data-collection-prev]');
  const next = q('[data-collection-next]');
  const cards = qa('.collection-card', collection);
  const step = () => cards[1].offsetLeft - cards[0].offsetLeft;
  const update = () => {
    const position = Math.min(cards.length, Math.round(collection.scrollLeft / step()) + 1);
    q('[data-collection-position]').textContent = `${position} / ${cards.length}`;
    prev.disabled = collection.scrollLeft <= 2;
    next.disabled = collection.scrollLeft >= collection.scrollWidth - collection.clientWidth - 3;
  };
  prev.addEventListener('click', () => collection.scrollBy({ left: -step(), behavior: reducedMotion.matches ? 'instant' : 'smooth' }));
  next.addEventListener('click', () => collection.scrollBy({ left: step(), behavior: reducedMotion.matches ? 'instant' : 'smooth' }));
  let scheduled = false;
  collection.addEventListener('scroll', () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => { update(); scheduled = false; });
  }, { passive: true });
  new ResizeObserver(update).observe(collection);
  update();
}

qa('[data-gallery]').forEach(button => button.addEventListener('click', () => {
  const asset = media[button.dataset.gallery];
  const img = q('#gallery-image');
  img.src = `/assets/${asset.file}.webp`;
  img.alt = asset.alt;
  q('#gallery-title').textContent = button.dataset.gallery === 'community' ? 'Good company. Little moments.' : 'A little room to slow down.';
  openDialog(q('#gallery-dialog'), button);
}));

function setupReveals() {
  if (reducedMotion.matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-visible');
    observer.unobserve(entry.target);
  }), { threshold: .08, rootMargin: '0px 0px 20px 0px' });
  qa('[data-reveal]').forEach(element => {
    // Above-the-fold content stays immediately available, including without JS.
    if (element.getBoundingClientRect().top < innerHeight) element.classList.add('is-visible');
    else { element.classList.add('reveal-ready'); observer.observe(element); }
  });
}
setupReveals();
reducedMotion.addEventListener('change', () => {
  if (reducedMotion.matches) qa('.reveal-ready').forEach(el => el.classList.add('is-visible'));
});

const header = q('.site-header');
const scrollObserver = new IntersectionObserver(([entry]) => header.classList.toggle('is-scrolled', !entry.isIntersecting));
const sentinel = q('#header-sentinel');
if (sentinel) scrollObserver.observe(sentinel);

// Browser back/forward restores the search URL and its visible filter state.
window.addEventListener('pageshow', event => { if (event.persisted) location.reload(); });

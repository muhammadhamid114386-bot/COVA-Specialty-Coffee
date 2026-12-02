export const business = Object.freeze({
  name: 'COVA Specialty Coffee',
  city: 'Rawalpindi',
  neighborhood: 'DHA Phase 1',
  address: 'Ground Floor, Building C12, near Shaheen Chowk, Sector F, DHA Phase 1, Rawalpindi, Pakistan',
  phone: '+92 330 5899080',
  telephone: 'tel:+923305899080',
  instagram: 'https://www.instagram.com/cafecova_/',
  maps: 'https://www.google.com/maps/search/?api=1&query=Cova+Specialty+Coffee+DHA+Phase+1+Rawalpindi',
  source: 'https://tastemap.pk/listing/cova-specialty-coffee-rawalpindi',
  hours: { status: 'unconfirmed', weekdays: '9 AM – midnight', weekends: '10 AM – midnight' },
  researchDate: '2026-12-02',
  priceStatus: 'historical',
  menuSourceDate: '2026-07-17',
  concept: true,
});

export const verification = Object.freeze({
  prices: 'Archived menu prices in PKR. Current prices and availability need confirmation with COVA.',
  photos: 'Licensed concept photography. These are not photographs of COVA’s products or premises.',
  ordering: 'A drink exploration demo. No orders, payments or pickup requests are sent.',
  hours: 'Opening hours are awaiting confirmation. Please call before making a special trip.',
});

export const categories = [
  { id: 'all', name: 'All drinks' },
  { id: 'hot', name: 'Hot coffee', subtitle: 'The everyday rituals.' },
  { id: 'iced', name: 'Iced coffee', subtitle: 'A refreshing change of pace.' },
  { id: 'slow', name: 'Slow bar', subtitle: 'A moment worth taking.' },
  { id: 'clouds', name: 'COVA clouds', subtitle: 'Discover the cloud collection.' },
  { id: 'matcha', name: 'Matcha', subtitle: 'Find your green moment.' },
  { id: 'other', name: 'Not coffee', subtitle: 'Something a little different.' },
];

const item = (id, name, category, price, options = {}) => ({
  id, name, category, price, priceStatus: 'historical', ...options,
});

// Names, prices and documented options come from the supplied research handoff.
// Missing recipes and per-item add-on applicability deliberately remain unknown.
export const products = [
  item('espresso', 'Espresso', 'hot', 600),
  item('americano', 'Americano', 'hot', 600),
  item('latte', 'Latte', 'hot', 720),
  item('flat-white', 'Flat White', 'hot', 725),
  item('cappuccino', 'Cappuccino', 'hot', 720),
  item('cortado', 'Cortado', 'hot', 700),
  item('piccolo', 'Piccolo', 'hot', 650),
  item('mocha', 'Mocha', 'hot', 800),
  item('spanish-latte', 'Spanish Latte', 'hot', 800, { featured: true }),
  item('iced-americano', 'Iced Americano', 'iced', 650),
  item('iced-latte', 'Iced Latte', 'iced', 770),
  item('iced-spanish', 'Iced Spanish', 'iced', 850),
  item('iced-mocha', 'Iced Mocha', 'iced', 850),
  item('peach-noir', 'Cova Peach Noir', 'iced', 950, { featured: true }),
  item('v60', 'V60', 'slow', 900, { temperatures: ['Hot', 'Iced'] }),
  item('cold-brew', 'Cold Brew', 'slow', 900),
  item('coconut-matcha', 'Coconut Matcha Cloud', 'clouds', 1295, { featured: true }),
  item('coconut-espresso', 'Coconut Espresso Cloud', 'clouds', 1295, { featured: true }),
  item('cocoa-mocha', 'Cocoa Mocha Cloud', 'clouds', 1150),
  item('sweet-vanilla', 'Sweet Vanilla Cloud', 'clouds', 1150),
  item('matcha-latte', 'Matcha Latte', 'matcha', 950, { temperatures: ['Hot', 'Iced'], featured: true }),
  item('strawberry-matcha', 'Strawberry Matcha', 'matcha', 1200, { featured: true }),
  item('mixed-berry-matcha', 'Mixed Berry Matcha', 'matcha', 1200),
  item('white-chocolate-matcha', 'White Chocolate Matcha', 'matcha', 1200),
  item('birthday-cake-matcha', 'Birthday Cake Matcha', 'matcha', 1200),
  item('peach-tea', 'Peach Iced Tea', 'other', 700),
  item('lemon-tea', 'Lemon Iced Tea', 'other', 700),
  item('berry-cooler', 'Mixed Berry Cooler', 'other', 750),
  item('hot-chocolate', 'Hot Chocolate', 'other', 800),
];

export const customization = {
  drinks: [
    { id: 'latte-pair', label: 'Latte', choices: { Hot: 'latte', Iced: 'iced-latte' } },
    { id: 'americano-pair', label: 'Americano', choices: { Hot: 'americano', Iced: 'iced-americano' } },
    { id: 'spanish-pair', label: 'Spanish', choices: { Hot: 'spanish-latte', Iced: 'iced-spanish' } },
    { id: 'mocha-pair', label: 'Mocha', choices: { Hot: 'mocha', Iced: 'iced-mocha' } },
    { id: 'matcha-latte', label: 'Matcha', choices: { Hot: 'matcha-latte', Iced: 'matcha-latte' } },
    { id: 'v60', label: 'V60', choices: { Hot: 'v60', Iced: 'v60' } },
    { id: 'cold-brew', label: 'Cold brew', choices: { Iced: 'cold-brew' } },
  ],
  // The handoff documents these café-wide, but not their applicability per drink.
  // Show the information without enabling unsupported combinations or charges.
  documentedFlavors: ['Vanilla', 'Hazelnut', 'Caramel'],
  unconfirmedAddOns: ['Flavors', 'Extra espresso', 'Additional matcha', 'Ice preferences'],
};

export function resolveDrink(drinkId, temperature) {
  const drink = customization.drinks.find(d => d.id === drinkId);
  if (!drink || !Object.hasOwn(drink.choices, temperature)) return null;
  return products.find(p => p.id === drink.choices[temperature]) ?? null;
}

export function filterProducts({ category = 'all', query = '' } = {}) {
  const normalized = query.trim().toLocaleLowerCase();
  return products.filter(p => (category === 'all' || p.category === category)
    && `${p.name} ${categories.find(c => c.id === p.category)?.name}`.toLocaleLowerCase().includes(normalized));
}

export const currency = value => new Intl.NumberFormat('en-PK').format(value);

export const matchaVariants = [
  { id: 'matcha-latte', label: 'Original', title: 'A little green. A little pause.', note: 'Matcha Latte, listed hot or iced on the archived menu.', tone: 'original' },
  { id: 'strawberry-matcha', label: 'Strawberry', title: 'A brighter kind of green.', note: 'Strawberry Matcha, from COVA’s archived matcha collection.', tone: 'strawberry' },
  { id: 'white-chocolate-matcha', label: 'White chocolate', title: 'Your softer side of green.', note: 'White Chocolate Matcha, from the archived collection.', tone: 'white-chocolate' },
];

export const media = {
  hero: { file: 'latte', alt: 'Milk being poured into a ceramic cup of coffee; concept photograph' },
  iced: { file: 'iced-coffee', alt: 'Iced coffee in a glass on a wooden table; illustrative photograph' },
  matcha: { file: 'matcha', alt: 'Green matcha latte in a ceramic cup; illustrative photograph' },
  brew: { file: 'brewing', alt: 'Coffee being brewed by hand through a filter; concept photograph' },
  detail: { file: 'coffee-detail', alt: 'Coffee in a white ceramic cup, viewed from above; concept photograph' },
  food: { file: 'kitchen', alt: 'A plate of green pasta and vegetables; kitchen moodboard photograph' },
  cafe: { file: 'cafe', alt: 'An independent café interior; moodboard photograph, not COVA premises' },
  community: { file: 'hero-coffee', alt: 'Friends bringing cups of coffee together; concept photograph' },
};

export const faqs = [
  ['Where is COVA?', 'COVA is listed on the ground floor of Building C12, near Shaheen Chowk, Sector F, DHA Phase 1, Rawalpindi. Use the directions link to plan your visit.'],
  ['Can I order through this website?', 'This independent concept lets you explore a historical menu and try a drink builder. It does not place orders or take payments. Contact the café for current service options.'],
  ['Are these the current menu prices?', 'No. Prices are archived references from the supplied research. Please confirm current prices and availability with COVA.'],
  ['What are the opening hours?', verification.hours],
  ['Where can I check ingredients or allergens?', 'Contact the café before choosing a drink or food item. Recipes, dietary suitability and allergen information have not been verified for this concept.'],
];

export const routes = ['/', '/menu/', '/coffee/', '/matcha/', '/kitchen/', '/story/', '/visit/', '/privacy/'];

// Prepared for a business-approved production launch. Deliberately not emitted
// by this independent, noindex prototype. No unconfirmed hours or ratings.
export function createLocalBusinessSchema(approvedOrigin) {
  const url = new URL(approvedOrigin);
  if (!['http:', 'https:'].includes(url.protocol)) throw new TypeError('A website origin is required.');
  const origin = url.origin;
  return {
    '@context': 'https://schema.org', '@type': 'CafeOrCoffeeShop',
    name: business.name, url: origin, telephone: business.phone,
    address: { '@type': 'PostalAddress', streetAddress: 'Ground Floor, Building C12, near Shaheen Chowk, Sector F, DHA Phase 1', addressLocality: 'Rawalpindi', addressRegion: 'Punjab', addressCountry: 'PK' },
    hasMenu: `${origin}/menu/`, sameAs: [business.instagram],
  };
}

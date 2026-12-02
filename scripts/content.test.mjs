import test from 'node:test';
import assert from 'node:assert/strict';
import { business, categories, createLocalBusinessSchema, customization, filterProducts, products, resolveDrink } from '../src/data.js';
import { escapeHTML, menuRow } from '../src/components.js';
import { pageConfig } from '../src/pages.js';

test('the archived handoff contains 29 unique drinks with historical prices', () => {
  assert.equal(products.length, 29);
  assert.equal(new Set(products.map(p=>p.id)).size, products.length);
  products.forEach(p => {
    assert.equal(p.priceStatus, 'historical');
    assert.ok(Number.isInteger(p.price) && p.price > 0);
    assert.ok(categories.some(c=>c.id === p.category));
  });
  assert.equal(products.find(p=>p.id==='coconut-matcha').price, 1295);
  assert.equal(products.find(p=>p.id==='iced-spanish').price, 850);
});

test('search combines category and case-insensitive partial name matching', () => {
  assert.equal(filterProducts({category:'matcha'}).length, 5);
  assert.equal(filterProducts({category:'matcha',query:'  STRAWBERRY  '})[0].id, 'strawberry-matcha');
  assert.equal(filterProducts({category:'hot',query:'strawberry'}).length, 0);
  assert.equal(filterProducts({query:'no-such-drink'}).length, 0);
  assert.equal(filterProducts({query:'<img src=x onerror=alert(1)>'}).length, 0);
});

test('the builder uses the documented price for the selected temperature', () => {
  assert.equal(resolveDrink('latte-pair','Hot').price,720);
  assert.equal(resolveDrink('latte-pair','Iced').price,770);
  assert.equal(resolveDrink('spanish-pair','Iced').id,'iced-spanish');
  assert.equal(resolveDrink('matcha-latte','Hot').price,950);
  assert.equal(resolveDrink('v60','Iced').price,900);
  assert.equal(resolveDrink('cold-brew','Hot'),null);
  assert.equal(resolveDrink('unknown','Iced'),null);
});

test('all enabled customization choices resolve, with no invented add-on charges', () => {
  customization.drinks.forEach(d=>Object.keys(d.choices).forEach(temp=>assert.ok(resolveDrink(d.id,temp))));
  assert.equal(Object.hasOwn(customization,'addOnPrices'),false);
  assert.equal(business.hours.status,'unconfirmed');
  assert.equal(business.concept,true);
});

test('menu row values are HTML escaped rather than interpreted', () => {
  const html=menuRow({...products[0],name:'<script>bad</script>'});
  assert.ok(!html.includes('<script>'));
  assert.ok(html.includes('&lt;script&gt;'));
  assert.equal(escapeHTML('"x" & y'), '&quot;x&quot; &amp; y');
});

test('all eight routes render exactly one level-one heading and no fake ordering', () => {
  assert.equal(Object.keys(pageConfig).length,8);
  for(const [route,page] of Object.entries(pageConfig)) {
    const html=page.render();
    assert.equal((html.match(/<h1[ >]/g)||[]).length,1,route);
    assert.ok(!html.includes('wa.me/'),route);
    assert.ok(!html.includes('Pay now'),route);
  }
});

test('production schema preparation excludes unverified hours and ratings', () => {
  const schema=createLocalBusinessSchema('https://approved.example');
  assert.equal(schema['@type'],'CafeOrCoffeeShop');
  assert.equal(schema.hasMenu,'https://approved.example/menu/');
  assert.equal(Object.hasOwn(schema,'aggregateRating'),false);
  assert.equal(Object.hasOwn(schema,'openingHoursSpecification'),false);
  assert.throws(()=>createLocalBusinessSchema('javascript:alert(1)'),TypeError);
});

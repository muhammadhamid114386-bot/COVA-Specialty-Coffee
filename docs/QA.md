# COVA concept — QA record

Testing date: 2 December 2026.

## Automated checks

- `npm run build`: 8 static pages and a 404 page generated successfully.
- `npm run check`: JavaScript syntax, local links / media, single H1, unique element IDs, language and noindex protection pass.
- `npm test`: 7 tests pass. Covers historical price integrity, combined search, variant pricing, applicability, escaping, all page compositions and safe production-schema preparation.

## Browser checks

Chromium browser QA used the managed preview and same-origin iframe layouts for controlled responsive viewport checks. No emulated physical-device performance is claimed. Desktop screenshot is a normal browser viewport; mobile screenshot is the 390 × 844px responsive frame.

Widths: 320, 360, 375, 390, 393, 414, 430, 768, 1024, 1280, 1440, 1920px.

All eight pages were inspected across those widths for layout width and heading overflow. The coffee illustration initially extended outside the composition on some widths; its decorative overflow is now contained. Root dimensions measured during native page transitions briefly include the outgoing frame; steady page dimensions were rechecked.

| Flow | Observed result |
| --- | --- |
| Menu search for `Strawberry` | 1 matching drink |
| Search with no matching drink | Honest empty state and working reset |
| Reset menu | 29 historical drinks restored |
| Matcha category | 5 drinks; category query reflected in URL |
| Product details | Correct historical price, modal dialog, Escape close |
| Mobile navigation | Opens by touch, keyboard stays in dialog, Escape closes |
| Drink builder, iced Spanish | Correct archived item and PKR 850 base price |
| Cold brew | Hot choice disabled; iced remains selected |
| Builder reset | Hot Latte, PKR 720 restored |
| Builder review | Correct drink and explicit no-order notice |
| Matcha variant | Strawberry name and accent state update |
| Featured collection | Next changes progress; Previous becomes available |
| Gallery | Correct local image opens in modal; Escape closes |
| Directions and telephone | Correct public destination / `tel:` values; no call or order sent |

## Limits and launch work

- No Lighthouse, field LCP/INP/CLS, physical Android/iOS or cross-browser Safari testing was performed.
- Reduced-motion CSS and JavaScript are implemented; an OS-level preference toggle was not exercised in this browser session.
- Screen reader conformance was not audited. Native semantics, labels, keyboard flow and focus return were checked selectively.
- Original COVA assets, current prices, hours, recipes, allergens and per-drink add-ons still require café confirmation.
- Menu and drink builder are browser-local prototype interactions, not a production ordering service.
- A private hosting audience and multiple noindex protections are required for the speculative preview.

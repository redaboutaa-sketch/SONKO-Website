# SONKO — Responsive specification

Three real breakpoints exist: **1160px**, **1100px**, **720px**. Type scales fluidly via `clamp()` at every width in between — do not add extra type steps.

## ≤1160px — navigation
- `header nav` → `display:none`
- header red CTA (`[data-desktop-cta]`) → `display:none`
- hamburger → `display:inline-flex`, 44×44, hairline border, radius 4, glyph `≡` at 22px
- header row: `height:72px; padding:0 20px`
- Drawer: full-screen white overlay, 26px nav links, red full-width CTA, 50/50 language buttons, contact block pinned to the bottom

## ≤1100px — grid collapse (tablet, 768–1100)
- `repeat(3|4|5|6, …)` → `repeat(2, minmax(0,1fr))`
- Asymmetric splits (`minmax(0,1.05fr) 1fr`, `110px 1fr 1fr`, `140px 1fr 1fr`, `64px 1fr`, footer `1.4fr 3×1fr`) → `minmax(0,1fr)` single column
- Sections with `padding:112px 32px` → `padding:72px 32px`
- Contact `aside` → `position:static` (sticky off)
- Consequences: hero stacks (text block, then image block with the floating card still absolutely positioned); services/how/why rows become stacked number → title → body; footer becomes a single column stack.

## ≤720px — mobile (390–720)
- Every remaining multi-column grid (`repeat(2..6)`) → single column
- Sections `112/96/88px` → `56px 20px`; `padding:0 32px` → `0 20px`
- `main section > div`: side padding 20px, internal `gap:36px`
- Card interiors `padding:40px|48px` → `28px`
- Footer wrapper padding → 20px sides
- About 21:9 image → `aspect-ratio:4/3` and overlap reduced (`margin-bottom:-40px`)
- Hero floating card → `position:static`, `margin-top:16px`, `max-width:none` (it becomes a normal block under the image)
- Cookie banner → full-width bottom bar: `left:0; right:0; bottom:0; max-width:none; border-radius:0`, only the top border kept

## Component-by-component

| Component | 1440 | 1024–1100 | 390 |
|---|---|---|---|
| Header | 88px row, 7 links + CTA + lang | 72px row, hamburger + lang | same, 20px gutters |
| Hero | 1.05fr/1fr, 64px gap, min-h min(760px,86vh) | stacked, image below text, card overhangs -40px | stacked, card static below image, 4:5 preserved |
| Value points | 3 hairline cells | 2 cells | 1 cell per row |
| Assortment | 4 cards × 20px gap | 2 cards | 1 card |
| Services 3-up | 3 cards | 2 cards | 1 card |
| Benefits (dark) | 64px number + text | stacked | stacked |
| Network map | text ↔ 5:4 map | stacked, map full width | stacked |
| Steps 5-up | 5 cards | 2 cards | 1 card |
| Buyer chips | wrap, 12px gap | wrap | wrap, full-width feel |
| Mission split | image ↔ text | stacked | stacked |
| Red CTA band | 1.3fr/1fr, buttons right | stacked, buttons left | stacked, buttons full flow |
| Product rows | 2 columns of horizontal cards | 1 column, still horizontal | 1 column, image above body |
| Services rows | 110px / 1fr / 1fr | 1 column | 1 column |
| How rows | 140px / 1fr / 1fr | 1 column | 1 column |
| About image | 21:9, -80px overlap | same | 4:3, -40px overlap |
| Contact | 1.25fr / .85fr sticky aside | 1 column, aside static below form | 1 column, fields 1-up |
| Footer | 4 columns | 1 column | 1 column |

## Mobile specifics at ~390px

- Gutters 20px; content width 350px
- Section rhythm 56px top/bottom, 36px between blocks inside a section
- H1 lands at the `clamp()` floor: home 40px/1.03, about 38px/1.02, others 36px/1.03
- Buttons keep their padding (19px 32px → ~58px tall) and wrap to full-ish width naturally; every hit target ≥44px (hamburger 44×44, drawer close 46×46, drawer links 22px padding = ~66px rows)
- Cards are full width, images keep their declared ratios (4:5 hero, 4:3 category, 3:2 mission/why, 16:10 contact, 4:3 about)
- Form: all fields stack to one column, 16px input text (prevents iOS zoom), submit left-aligned
- Cookie banner is a bottom bar, so it never covers the hero CTA
- Animation: same reveal and same dash loops (they are cheap); the map SVG scales with its 5:4 box
- What disappears on mobile: desktop nav, header CTA (moved into the drawer), the hero card's overhang, the sticky contact aside. Nothing else is removed — no section, no copy, no image is dropped.

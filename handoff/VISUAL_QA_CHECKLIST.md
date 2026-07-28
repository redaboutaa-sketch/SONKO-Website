# SONKO — Visual QA

Compare the Replit build against the approved design at four viewports, per page (7 pages × 4 = 28 screenshots).

Viewports: **1440×900**, **1280×800**, **768×1024**, **390×844**.

## Tolerances

| Property | Allowed deviation |
|---|---|
| Colour (hex) | 0 — exact match |
| Font size / line-height | ±1px |
| Letter-spacing | 0 |
| Section vertical padding | ±4px |
| Container width / gutters | ±2px |
| Grid gap | ±2px |
| Card interior padding | ±2px |
| Border radius | 0 (4px / 8px only) |
| Border width & colour | 0 |
| Shadow | exact string |
| Image aspect ratio | exact (4:5, 4:3, 3:2, 21:9, 16:10, 5:4, 1:1 cells) |
| Total page height | ±2% |
| Animation duration / easing | exact values |

## Per-view checks

1. **Header** — 88px at scroll 0; 66px + hairline shadow after 24px scroll; logo 46px; 7 nav links visible ≥1161px; hamburger only ≤1160px.
2. **Hero** — text column wider than image column; image is 4:5 and ≤660px tall; floating card overhangs the image's left edge by 40px (desktop) and sits below the image at 390px; dashed red curve animating at the bottom of the image column.
3. **Typography** — no weight above 600; H1 letter-spacing negative and matching the table; eyebrows uppercase red at +1.5px.
4. **Red usage** — red appears only on: CTA fills, eyebrows, active nav/lang, numeric markers, accent rules/dots, route lines, the two red bands. Never as body text or a large background elsewhere.
5. **Backgrounds** — alternation white / `#F5F5F5` / `#111111` / `#DE131E` matches the section order in `LAYOUT_SPEC.md`; every section keeps its 1px bottom hairline.
6. **Cards** — 4-up assortment at 20px gaps; hover lifts 4px with the exact shadow; brand list is plain text; the micro red rule + label row is present; no price/badge/basket.
7. **Images** — every crop centred and `cover`; no zoom on hover; no overlays, gradients or filters; about image overlaps the next section.
8. **Motion** — reveal is 26px/750ms/`cubic-bezier(.16,1,.3,1)`, once; row-level reveals stagger by scroll, grid-level reveal as one block; four dash loops at 14/18/22/26s; two pulsing map halos.
9. **Contact** — aside sticky at `top:120px` ≥1101px, static below; inputs 14px padding, focus border red only; success panel has the 3px red top border.
10. **Footer** — 4 columns ≥1101px; ring wordmark 3px red; links at 70% white → 100% on hover.
11. **Mobile** — cookie banner is a bottom bar; nothing horizontally scrolls (`document.documentElement.scrollWidth === clientWidth`); every hit target ≥44px.
12. **Reduced motion** — with the OS setting on, no translation or dash animation runs and all content is visible.

## Automated spot checks

```js
getComputedStyle(document.querySelector('header > div')).height       // "88px" / "66px"
getComputedStyle(card).boxShadow          // hover: rgba(17,17,17,.09) 0 18px 40px
getComputedStyle(h1).letterSpacing        // "-1.6px"
document.documentElement.scrollWidth === document.documentElement.clientWidth  // true
```

Sign-off: a reviewer flipping between design and build at 1440 and 390 should not be able to name a difference other than photography.

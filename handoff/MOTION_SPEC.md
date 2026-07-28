# SONKO — Motion specification

Everything here exists in the approved design. There is **no** animation library, **no** parallax, **no** pinned/sticky scroll effect other than the header and the contact aside, and **no** page transition.

Global easing: `cubic-bezier(.16,1,.3,1)` (a strong ease-out — the signature of the design) for reveals and size changes; `ease` for 150–200ms colour/shadow micro-transitions; `linear` for the infinite route dashes; `ease-in-out` for the node pulse.

Duration bands actually used:
- micro (colour, border, shadow, 1px lifts): **150ms**
- component (card lift + shadow, header shadow): **200ms**
- header height: **250ms**
- section reveal: **750ms**
- ambient loops: **3.4s / 14s / 18s / 22s / 26s**

---

## 1. Scroll reveal (the only entrance animation)

```
selector:   [data-reveal]
enabled by: html.reveal-ready (class added on mount, so no flash for no-JS)
initial:    opacity: 0; transform: translateY(26px)
animate to: opacity: 1; transform: none         (attribute data-in="1")
transition: opacity .75s cubic-bezier(.16,1,.3,1),
            transform .75s cubic-bezier(.16,1,.3,1)
trigger:    IntersectionObserver
              threshold: 0.08
              rootMargin: '0px 0px -8% 0px'
play:       once — element is unobserve()d on first intersection
re-scan:    every 700ms (setInterval) + requestAnimationFrame after each
            state update, so newly mounted page content is picked up
```

**Stagger:** there is no delay-based stagger. Rhythm comes from *where* `data-reveal` sits:
- On a **container** (assortment grid, services grid, products grid, timeline, steps grid) → the whole group reveals as one block.
- On **each row** (home benefits ×5, services rows ×6, why rows ×5, how-detail rows ×5) → they reveal one after another as the user scrolls, which reads as a natural stagger.
Keep this split exactly. Adding a 60ms cascade to grid children is acceptable only if the group still lands within ~250ms of the first child; do not stagger rows that already reveal individually.

Sections that intentionally have **no** reveal: the hero (visible on load), the red CTA band, page headers, the footer, and the contact form.

## 2. Header

```
trigger:  window.scrollY > 24 (passive scroll listener, state flag)
height:   88px → 66px      transition: height .25s cubic-bezier(.16,1,.3,1)
shadow:   none → 0 1px 0 rgba(17,17,17,.09)   transition: box-shadow .2s ease
reverse:  same values, symmetrical, back at scrollY <= 24
```
Background stays `#fff` before and after — no blur, no translucency, no colour change.

Nav link hover:
```
color: #202124 → #DE131E              transition: color .15s ease
border-bottom-color: transparent → #DE131E   transition: border-color .15s ease
(2px bar, full link width, no width animation)
```

## 3. Route lines (ambient, always running)

```
@keyframes s-dash { to { stroke-dashoffset: -1200 } }
```

| Instance | dasharray | width | duration |
|---|---|---|---|
| Hero curve | `10 14` | 2 | `26s linear infinite` |
| Network map route A | `8 12` | 2.5 | `18s linear infinite` |
| Network map route B | `8 12` | 2.5 | `22s linear infinite` |
| How-we-work baseline | `14 18` | 2 | `14s linear infinite` |

Direction: negative offset = dashes travel forward along the path. Never speed these up; the slowness is what makes it read as logistics rather than decoration.

## 4. Map node pulse

```
@keyframes s-pulse {
  0%,100% { opacity:.25; transform:scale(1) }
  50%     { opacity:.9;  transform:scale(1.35) }
}
element: 14px red circle behind a 6px solid node, opacity .25
timing:  3.4s ease-in-out infinite
delays:  node 1 = 0s, node 2 = .9s   (third node has no halo)
```

## 5. Hover & press (complete list)

| Element | From → To | Transition |
|---|---|---|
| Primary red button | `background:#DE131E → #B60F18`, `translateY(0 → -1px)` | `background .15s ease, transform .15s ease` |
| Secondary/hairline button | `border-color:#E5E5E5 → #111111` | `border-color .15s ease` |
| Ghost button on dark | `background:transparent → #fff`, `color:#fff → #111111`, `border-color:rgba(255,255,255,.3) → #fff` | `border-color .15s ease, background .15s ease` |
| White button on red band | `translateY(0 → -1px)` | `transform .15s ease` |
| Text/arrow CTA | `color:#111111 → #DE131E` (red 1px underline stays) | `color .15s ease` (inherited default) |
| Category card | `translateY(0 → -4px)` + shadow `none → 0 18px 40px rgba(17,17,17,.09)` | `transform .2s cubic-bezier(.16,1,.3,1), box-shadow .2s ease` |
| Service card | `border-color → #111111`, `translateY(0 → -3px)` | `border-color .15s ease, transform .2s cubic-bezier(.16,1,.3,1)` |
| Product row card | shadow `none → 0 18px 40px rgba(17,17,17,.09)` (no lift) | `box-shadow .2s ease` |
| Value-point cell | `background:#fff → #F5F5F5` | `background .15s ease` |
| Customer chip | `background:#fff → #DE131E`, `color → #fff`, `border-color → #DE131E` | `background .15s, color .15s, border-color .15s ease` |
| Footer / dark links | `rgba(255,255,255,.7) → #fff` | default (instant) |
| Contact panel links | `#fff → #DE131E` | default |
| Language button | inactive `#898989` → active `#DE131E` (state, not hover) | none |
| Form field | `border-color:#E5E5E5 → #DE131E` on focus | `border-color .15s ease` |

**No image hover zoom anywhere.** Images are static; the card lifts, the photo does not scale. Do not add `scale(1.05)` on images — it makes the site read as e-commerce.
**No press/active scale-down.** No `:active` transform exists.

## 6. Arrow glyphs

The `→` inside buttons is a plain `<span>` and does **not** translate on hover in the current design. If Replit wants the arrow nudge, the only acceptable version is `transform: translateX(2px); transition: transform .15s ease` on hover — never more than 2px, never on the text CTA underline.

## 7. Page switching

No page transition. `go()` sets state, closes the mobile drawer, resets `sent`, and calls `window.scrollTo({top:0, behavior:'auto'})` — an instant jump. Newly rendered `[data-reveal]` elements are then observed on the next frame, so the new page's sections reveal as the user scrolls (content above the fold reveals immediately on intersection).

Form submit is the one exception: `window.scrollTo({top:0, behavior:'smooth'})`.

## 8. Reduced motion

Not implemented in the design file, and required in the build:
```css
@media (prefers-reduced-motion: reduce){
  [data-reveal]{transition:none}
  html.reveal-ready [data-reveal]{opacity:1;transform:none}
  [style*="animation"]{animation:none !important}
}
```
Keep colour/border transitions; drop dashes, pulse and translate.

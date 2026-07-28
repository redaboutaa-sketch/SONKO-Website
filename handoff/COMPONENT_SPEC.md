# SONKO — Component inventory

18 components. Names match the design's own list.

| Component | Purpose | Variants / props | Notes |
|---|---|---|---|
| `Header` | sticky top bar | `scrolled` bool | 88→66px, hairline shadow when scrolled |
| `MobileNav` | full-screen drawer ≤1160px | `open` bool | logo + close, link list, red CTA, 2 lang buttons, contact block |
| `LanguageSwitcher` | NL/EN | `lang`, `onDark` | desktop: text buttons + `|`; mobile: two bordered 50/50 buttons; dark variant uses `#fff` / `rgba(255,255,255,.55)` |
| `Hero` | home hero | — | 1.05fr/1fr split, 4:5 image, overhanging card, dashed route |
| `SectionHeader` | eyebrow + H2 (+ lead) | `width` (640/680/720px), `align` (start/end) | eyebrow→H2 gap 20px |
| `Button` | all CTAs | `primary` / `secondary` / `text` / `onDarkGhost` / `onRedWhite` | see below |
| `CategoryCard` | assortment 4-up | `image, title, brands` | 4:3 image, 24px body, red micro-CTA row |
| `ProductRow` | products 2-up | `image, key, title, items, specs` | horizontal 1fr/1.1fr card, image `min-height:260px` |
| `ServiceCard` | services 3-up | `n, title, body` | 32px padding, `min-height:200px` |
| `BenefitRow` | dark home list / why page rows | `n, title, body`, `variant: dark|light` | dark: 64px number column; light: baseline number + H2 |
| `ProcessStep` | how-we-work 5-up | `n, title, body` | dot + rule header |
| `CustomerChip` | buyer types | `label` | hover inverts to red |
| `ImageTextSplit` | mission / services / why splits | `ratio (3:2 | 4:3), side (left|right)` | 1fr/1fr, gap 64–72px, `align-items:center` |
| `NetworkMap` | inline SVG map | — | 5:4 grey panel, 2 animated routes, 3 nodes, 2 halos |
| `RfqForm` | contact form | `sent` bool | success panel replaces form |
| `CtaBand` | closing CTA | `variant: red-split | red-strip` | 104px / 88px padding |
| `Footer` | site footer | — | 1.4fr + 3×1fr, ring wordmark |
| `CookieBanner` | consent | `open` bool | bottom-left card, full-width bar ≤720px |
| `ImageSlot` | ratio-locked photo | `ratio, src, alt` | `object-fit:cover`, radius 8, `#F5F5F5` backing |

---

## Button system (literal)

| Variant | Box | Type | Rest | Hover |
|---|---|---|---|---|
| Primary (hero/section) | `padding:19px 32px; border-radius:4px` | 500 15px/1, ls +.8px, uppercase | `#DE131E` bg, `#fff` | `#B60F18`, `translateY(-1px)` |
| Primary (header) | `padding:13px 22px` | 500 14px/1, ls +.6px | `#DE131E`, `#fff` | `#B60F18` |
| Primary (compact, in panels) | `padding:16px 24px` or `18px 28px` | 500 14–15px/1 | `#DE131E`, `#fff` | `#B60F18` |
| Secondary | `padding:16px 24px; border:1px solid #E5E5E5`, white | 500 14px/1, ls +.6px | `#111111` text | `border-color:#111111` |
| Secondary (hero) | `padding:19px 32px` | 500 15px/1, ls +.8px | white bg, hairline | `border-color:#111111` |
| Text / arrow CTA | `border-bottom:1px solid #DE131E; padding-bottom:6px` | 500 15px/1 | `#111111` | `#DE131E` |
| Ghost on dark | `padding:16px 24px; border:1px solid rgba(255,255,255,.3)` | 500 14px/1, ls +.6px | `#fff` | white fill, `#111111` text |
| White on red band | `padding:19px 30px`, `#fff` bg | 500 15px/1, ls +.8px | `#111111` text | `translateY(-1px)` |
| Outline on red band | `padding:19px 30px; border:1px solid rgba(255,255,255,.55)` | 500 15px/1 | `#fff` | `border-color:#fff` |
| Submit | `padding:19px 32px`, no border | 500 15px/1, ls +.8px | `#DE131E` | `#B60F18`, `translateY(-1px)` |

Icon gap: `10px` (14px buttons) / `12px` (15px buttons). Icon = `→` text glyph, `font-size:16px` in the hero. All buttons are `display:inline-flex; align-items:center`. Radius is always 4px. No shadows on buttons. Focus (to add in build): `outline:2px solid #DE131E; outline-offset:2px`. Disabled (to add): 40% opacity, no colour change.

## CategoryCard (do not turn this into an e-commerce tile)

```
container: background:#fff; border:1px solid #E5E5E5; border-radius:8px;
           overflow:hidden; display:flex; flex-direction:column;
           transition: transform .2s cubic-bezier(.16,1,.3,1), box-shadow .2s ease
hover:     transform:translateY(-4px); box-shadow:0 18px 40px rgba(17,17,17,.09)
image:     aspect-ratio:4/3; background:#F5F5F5; object-fit:cover (no zoom on hover)
body:      padding:24px; display:flex; flex-direction:column; gap:10px; flex:1 1 auto
title:     500 20px/1.25; ls -.4px
brands:    400 14px/22.4px; color:#5A5A5A     ← plain text list, not tags/badges
cta row:   margin-top:auto; padding-top:16px; 18×1px red rule + 12.8px uppercase
           red label, ls 1.1px
```
Hierarchy is **image → category → brand references → label**. No price, no "add", no basket, no rating, no badge, no gradient overlay on the photo. The card never grows a second CTA button.

## ProductRow

```
grid: minmax(0,1fr) minmax(0,1.1fr); image cell min-height:260px
body: padding:32px; gap:14px
order: red 12.8px key (ls 1.2px, uppercase) → 500 26px/1.2 title (ls -.6px)
       → 16px items → footer row (border-top hairline, padding-top:20px)
hover: box-shadow only
```

## Form fields

```
label:       500 14px/22.4px, always visible above the field, gap 8px,
             required marked with " *" in the label text
input:       border:1px solid #E5E5E5; border-radius:4px; padding:14px;
             font: 400 16px/25.6px; color:#111111; outline:none;
             transition: border-color .15s ease
date input:  padding:13px 14px (optical match)
focus:       border-color:#DE131E   (no glow, no ring, no shadow)
textarea:    rows=4; padding:14px; resize:vertical
checkbox:    18×18px; accent-color:#DE131E; margin-top:2px; label 14px #202124
grid:        two columns repeat(2,minmax(0,1fr)); gap:20px; form gap:24px
placeholder: #898989
error (build):  border-color:#DE131E + 14px red helper text below the field
success:     panel replaces the form (see LAYOUT_SPEC page 07) — never a toast
```
Use styled native controls. Do not swap in a component-library input, do not add floating labels, do not add rounded pills.

## Iconography

- No icon font, no SVG icon set. `→` `≡` `×` `|` are text.
- Decorative primitives: 8px/10px red `border-radius:50%` dots; 1px grey rules; 18px/44px red bars; 2px red left borders.
- Two hand-authored inline SVGs only: the network map (`0 0 520 420`) and the process line (`0 0 480 180`), plus two ambient route paths (hero `0 0 600 300`, CTA ellipses `0 0 1400 300`).
- Do not substitute Lucide/Heroicons/FontAwesome anywhere.

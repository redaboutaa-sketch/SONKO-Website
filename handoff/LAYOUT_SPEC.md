# SONKO — Layout & section specification

Every section: inner wrapper is `max-width:1400px; margin:0 auto`. "Padding" below is that wrapper's padding.

Grid notation is literal CSS. `minmax(0,Xfr)` everywhere — keep the `minmax(0,…)` or long words will blow the columns out.

---

## HEADER (all pages)

- `position:sticky; top:0; z-index:60; background:#fff; transition:box-shadow .2s ease`
- Row: `padding:0 32px; height:88px; display:flex; align-items:center; gap:32px; transition:height .25s cubic-bezier(.16,1,.3,1)`
- Logo: `<img>` `height:46px; width:auto; mix-blend-mode:multiply`, `flex:0 0 auto`
- Nav: `display:flex; gap:28px; margin-left:8px; flex:1 1 auto`; links `padding:6px 0; border-bottom:2px solid transparent; white-space:nowrap`
- Right cluster: `display:flex; gap:20px` → language switch (`gap:8px`, `EN | NL`, divider `#E5E5E5`), red CTA, hamburger (hidden on desktop)
- Scrolled (`window.scrollY > 24`): row height `66px`, shadow `0 1px 0 rgba(17,17,17,.09)`

## MOBILE DRAWER

Full-screen overlay, `position:fixed; inset:0; z-index:70; background:#fff; padding:24px 24px 40px; overflow:auto`.
Top bar: 42px logo + 46×46 close button. Nav column: `border-top:1px solid #E5E5E5`, each link `padding:22px 0; border-bottom:1px solid #E5E5E5`. Then red full-width CTA (`padding:20px 24px`), then two 50/50 language buttons (`padding:16px`), then `margin-top:auto` contact block (phone, e-mail, address, 14px).

---

# PAGE 01 — HOME

### 1. Hero
`position:relative; overflow:hidden; border-bottom:1px solid #E5E5E5`
Grid `minmax(0,1.05fr) minmax(0,1fr)`, `gap:64px`, `align-items:center`, `min-height:min(760px,86vh)`, wrapper `padding:0 32px`.
- Left (`padding:88px 0`): red 44×2px rule + eyebrow (gap 14px, mb 28px) → H1 (mb 28px) → lead (mb 40px) → button row (`gap:14px`, mb 44px) → chip row (`gap:10px`).
- Right (`padding:56px 0`, `position:relative`): image box `width:100%; aspect-ratio:4/5; max-height:660px; border-radius:8px; overflow:hidden; background:#F5F5F5`.
- Floating card: `position:absolute; left:-40px; bottom:104px; max-width:250px; background:#fff; border:1px solid #E5E5E5; border-radius:8px; padding:20px 24px;` shadow `0 12px 32px rgba(17,17,17,.08)`; red 12.8px uppercase label (ls 1.2px, mb 8px) + 500 17px/1.35 text.
- Route line: inline SVG `viewBox="0 0 600 300" preserveAspectRatio="none"`, `position:absolute; inset:auto 0 8px 0; height:120px; pointer-events:none`; path `M-20 240 C 140 240, 180 90, 320 90 S 520 200, 640 120`, red, `stroke-width:2`, `stroke-dasharray:10 14`, animated (see MOTION_SPEC).

Composition logic: text column is intentionally wider (1.05fr) than the image; the portrait 4:5 image plus the card overhanging its left edge by 40px creates the asymmetry. Do not centre the hero, do not equalise the columns, do not clip the overhang (parent section is `overflow:hidden`, the card overhang is inside the padding).

### 2. Value proposition
`padding:112px 32px`. Grid `minmax(0,1fr) minmax(0,1.15fr)`, `gap:80px`, `align-items:start`, container has `data-reveal`.
Left: eyebrow (mb 20px) + H2. Right: 19px/1.7 lead (mb 40px) + a **hairline grid**: `grid-template-columns:repeat(3,minmax(0,1fr)); gap:1px; background:#E5E5E5; border:1px solid #E5E5E5; border-radius:8px; overflow:hidden` with white cells `padding:28px 24px` (the 1px gap + grey background *is* the divider). Cell: red 12.8px number (ls 1.2px, mb 14px) → 500 18px/1.3 title (mb 10px) → 14px body.

### 3. Assortment (categories)
`background:#F5F5F5; padding:112px 32px`.
Header row: `display:flex; flex-wrap:wrap; gap:32px; justify-content:space-between; align-items:end; margin-bottom:48px` — left block `max-width:640px` (eyebrow / H2 / 16px lead `max-width:56ch`), right secondary button (`padding:16px 24px`).
Grid `repeat(4,minmax(0,1fr))`, `gap:20px`. Card spec in `COMPONENT_SPEC.md`.
Below grid: 14px note, `margin:24px 0 0; max-width:80ch`, colour `#898989`.

### 4. What we do (services 3-up)
`padding:112px 32px`. Header `max-width:720px; margin-bottom:56px`. Grid `repeat(3,minmax(0,1fr)); gap:20px`. Card: `border:1px solid #E5E5E5; border-radius:8px; padding:32px; min-height:200px; display:flex; flex-direction:column; gap:12px` → mono red number, 500 22px title, 16px body.

### 5. Why SONKO (dark)
`background:#111111; color:#fff; padding:112px 32px`. Grid `minmax(0,.85fr) minmax(0,1.15fr)`, `gap:72px`, `align-items:start`.
Left (own `data-reveal`): eyebrow, white H2 (mb 28px), ghost button.
Right: five rows, **each with its own `data-reveal`** → `display:grid; grid-template-columns:64px minmax(0,1fr); gap:24px; padding:28px 0; border-top:1px solid rgba(255,255,255,.14)`. Number column is mono red with `padding-top:6px`. Title 500 24px/1.25 white, body 16px `rgba(255,255,255,.7)` `max-width:62ch`.

### 6. International network
`padding:112px 32px`. Grid `1fr 1fr`, `gap:72px`, `align-items:center`.
Left: eyebrow → H2 `clamp(34px,3.6vw,52px)`/1.07 ls -1.1px (mb 24px) → 16px lead `max-width:56ch` (mb 32px) → bullet list `gap:14px`, each row `display:flex; gap:14px; align-items:baseline` with an 8px red dot.
Right: `background:#F5F5F5; border:1px solid #E5E5E5; border-radius:8px; padding:32px; aspect-ratio:5/4` holding an inline SVG map (`viewBox="0 0 520 420"`): grey polygon outlines (`stroke #E5E5E5`), two animated red dashed routes (`stroke-width:2.5; stroke-linecap:round; stroke-dasharray:8 12`), three 6px red nodes, two 14px pulsing halos at `.25` opacity, and three 13px mono labels (Amsterdam / EU / Export).

### 7. How we work (5-up)
`background:#F5F5F5; padding:112px 32px`. Header `max-width:680px; margin-bottom:56px`. Grid `repeat(5,minmax(0,1fr)); gap:20px`. Step card: white, hairline, radius 8, `padding:28px`, `gap:12px`; top row = 10px red dot + 1px grey rule filling remaining width; then mono red number, 500 19px title, 14px body. Below: text CTA with `border-bottom:1px solid #DE131E; padding-bottom:6px`, `margin-top:32px`.

### 8. Professional buyers
`padding:112px 32px`. Grid `minmax(0,.8fr) minmax(0,1.2fr)`, `gap:72px`, `align-items:start`. Left: eyebrow, H2 `clamp(32px,3.2vw,48px)`/1.07 ls -1px, 16px lead `max-width:44ch`. Right: chip cloud `display:flex; flex-wrap:wrap; gap:12px`; chip `border:1px solid #E5E5E5; border-radius:4px; padding:16px 22px`, 500 18px/1.2 ls -.3px.

### 9. Mission (image ↔ text)
Wrapper `padding:0 32px`; inner grid `1fr 1fr`, `gap:72px`, `align-items:center`, `padding:112px 0`.
Left: `aspect-ratio:3/2; border-radius:8px; overflow:hidden; background:#F5F5F5`.
Right: eyebrow → H2 `clamp(32px,3.4vw,52px)`/1.07 ls -1.1px → 19px/1.7 body `max-width:56ch` → red-underlined text CTA.

### 10. Final CTA band
`background:#DE131E; color:#fff; position:relative; overflow:hidden`. Content `padding:104px 32px`, grid `minmax(0,1.3fr) minmax(0,1fr)`, `gap:56px`, `align-items:center`, `z-index:1`. Left: white H2 + `rgba(255,255,255,.85)` 19px/1.6 lead `max-width:52ch`. Right: two buttons, `justify-content:flex-end`, `gap:14px` — white/ink primary + white-outline ghost.
Background: SVG `viewBox="0 0 1400 300" preserveAspectRatio="none"`, `inset:0`, `opacity:.35`, two concentric ellipses (cx 1150 rx 360 ry 150; cx 1250 rx 230 ry 96), 2px white strokes at .5 / .35 alpha.

---

# PAGE 02 — PRODUCTS

1. **Header** — `background:#F5F5F5; padding:88px 32px`; grid `minmax(0,1.1fr) minmax(0,1fr)`, `gap:64px`, `align-items:end`. Left: eyebrow / H1 (18ch) / 16px lead (62ch). Right: block with `border-left:2px solid #DE131E; padding-left:24px` — 500 20px title + 14px body.
2. **Category rows** — `padding:96px 32px`; grid `repeat(2,minmax(0,1fr))`, `gap:24px`, container `data-reveal`. Each card: `border:1px solid #E5E5E5; border-radius:8px; overflow:hidden; display:grid; grid-template-columns:minmax(0,1fr) minmax(0,1.1fr)` — image cell `min-height:260px` on the left, body `padding:32px; gap:14px` on the right: red uppercase 12.8px key → 500 26px title → 16px items → footer row `margin-top:auto; padding-top:20px; border-top:1px solid #E5E5E5` with a grey micro-label and `FTL · 20ft/40ft · Pallet` in 14px medium.
3. **Packaging + extra** — `background:#F5F5F5; padding:96px 32px`; grid `repeat(2,minmax(0,1fr))`, `gap:24px`, container `data-reveal`. Left panel white, hairline, radius 8, `padding:40px`. Right panel `background:#111111`, radius 8, `padding:40px`, white 26px title, `rgba(255,255,255,.7)` body (mb 28px), red CTA button (`padding:16px 24px`).

# PAGE 03 — SERVICES

1. **Header** — `padding:88px 32px 72px`: eyebrow, H1 (16ch), 19px/1.7 lead (64ch). No image.
2. **Service rows** — wrapper `padding:0 32px`; each row own `data-reveal`: `grid-template-columns:110px minmax(0,1fr) minmax(0,1fr); gap:40px; align-items:start; padding:44px 0; border-bottom:1px solid #E5E5E5` → mono 14px red number (`padding-top:8px`) | H2 `clamp(24px,2.3vw,34px)` | 16px body (56ch).
3. **Split** — `background:#F5F5F5; padding:96px 32px`; grid `1fr 1fr`, `gap:64px`, `align-items:center`. Left image `aspect-ratio:4/3`, radius 8, white backing. Right: eyebrow, H2 `clamp(30px,3.2vw,48px)`, 16px body (54ch), red CTA (`padding:18px 28px`).

# PAGE 04 — ABOUT

1. **Header + overlap image** — `padding:88px 32px 0`: eyebrow, H1 `clamp(38px,5.2vw,80px)` ls -2px (14ch, mb 40px), then image `aspect-ratio:21/9; border-radius:8px; overflow:hidden; margin-bottom:-80px` (deliberate overlap into the next section).
2. **Lead + body** — section `padding-top:120px` (compensates the -80px), wrapper `padding:0 32px 96px`; grid `minmax(0,1fr) minmax(0,1.2fr)`, `gap:72px`, `align-items:start`. Left: 500 `clamp(22px,2vw,28px)`/1.45 lead. Right: two 18px/1.75 paragraphs, `gap:24px`.
3. **Pull-quote** — `background:#111111; color:#fff; padding:96px 32px`; single paragraph 600 `clamp(28px,3.4vw,52px)`/1.15 ls -1.2px, `max-width:24ch`.
4. **Timeline** — `padding:96px 32px`; grid `repeat(4,minmax(0,1fr))`, `gap:24px`, container `data-reveal`; each item `border-top:2px solid #DE131E; padding-top:24px` → 500 21px title (mb 12px) + 14px body.

# PAGE 05 — WHY SONKO

1. **Header** — `background:#F5F5F5; padding:88px 32px`: eyebrow, H1 (18ch), 16px lead (56ch).
2. **Benefit rows** — wrapper `padding:0 32px`; per row `data-reveal`: grid `minmax(0,.9fr) minmax(0,1.1fr)`, `gap:56px`, `padding:56px 0`, `border-bottom:1px solid #E5E5E5`. Left: baseline-aligned pair — big red number 600 `clamp(40px,4vw,64px)` ls -2px + H2 `clamp(24px,2.4vw,36px)` ls -.8px, `gap:24px`. Right: 18px/1.75 body (60ch).
3. **Split CTA** — `padding:96px 32px`; grid `1fr 1fr`, `gap:64px`, `align-items:center`; left image `aspect-ratio:3/2`; right H2 + 16px body (52ch) + red CTA.

# PAGE 06 — HOW WE WORK

1. **Header + line graphic** — `padding:88px 32px 64px`; grid `minmax(0,1.2fr) minmax(0,1fr)`, `gap:64px`, `align-items:end`. Right cell `height:180px` holds SVG `viewBox="0 0 480 180"`: static grey 2px baseline at y=140, animated red dashed line over it (`stroke-dasharray:14 18`), five 6px red nodes at x = 20/135/250/365/465.
2. **Detail rows** — wrapper `padding:0 32px`; per row `data-reveal`: grid `140px minmax(0,1fr) minmax(0,1fr)`, `gap:40px`, `padding:56px 0`, `border-bottom:1px solid #E5E5E5`. Col 1 ghost number (grey fill + 1px grey text-stroke). Col 2 H2 + 16px body (46ch). Col 3 note block `border-left:2px solid #DE131E; padding:4px 0 4px 24px`, 14px (46ch).
3. **Red CTA strip** — `background:#DE131E; padding:88px 32px`; `display:flex; flex-wrap:wrap; gap:32px; align-items:center; justify-content:space-between` — white H2 (20ch) + white/ink button.

# PAGE 07 — CONTACT / RFQ

Single section `padding:80px 32px 96px`; grid `minmax(0,1.25fr) minmax(0,.85fr)`, `gap:64px`, `align-items:start`.
- **Left**: eyebrow → H1 → 16px lead (56ch, mb 40px) → RFQ form (`border:1px solid #E5E5E5; border-radius:8px; padding:40px; display:flex; flex-direction:column; gap:24px`). Field groups: 2-column `repeat(2,minmax(0,1fr)); gap:20px` for company/contact, e-mail/phone, country/date; full width for products; 2-column for quantity/destination; full-width textarea; checkbox row; submit `align-self:flex-start`.
- **Right aside**: `display:flex; flex-direction:column; gap:20px; position:sticky; top:120px` → 16:10 image box → dark contact panel (`#111111`, radius 8, `padding:32px`, red uppercase label, 500 18px links) → three hairline panels (`padding:32px`): hours, address, meeting (with secondary button).
- After submit: form is replaced by a success panel — `border:1px solid #E5E5E5; border-top:3px solid #DE131E; border-radius:8px; padding:48px`, 600 32px/1.15 ls -.9px title, 16px body (56ch), secondary "send another" button. Scroll animates to top (`behavior:'smooth'`).

# FOOTER (all pages)

`background:#111111; color:#fff`; `padding:80px 32px 40px`; grid `minmax(0,1.4fr) repeat(3,minmax(0,1fr))`, `gap:48px`.
Column 1: SONKO wordmark inside a red ring (`border:3px solid #DE131E; border-radius:50%; padding:12px 34px`, 600 26px ls .5px, red), tagline 16px `rgba(255,255,255,.7)` (34ch), then 14px contact lines.
Columns 2–4: uppercase 12.8px labels (ls 1.4px) + link lists `gap:12px`, links `rgba(255,255,255,.7)` → `#fff` on hover.

# COOKIE BANNER

`position:fixed; left:24px; bottom:24px; z-index:65; max-width:440px; background:#fff; border:1px solid #E5E5E5; border-radius:8px; padding:24px`, shadow `0 20px 48px rgba(17,17,17,.14)`; 14px text (mb 18px) + two buttons `gap:10px` (red accept / hairline decline, both `padding:13px 20px`, 500 14px).

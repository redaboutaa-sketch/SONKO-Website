# SONKO — Design system (literal values)

All values below are taken verbatim from `SONKO Website.dc.html`.

## 1. Color

| Token | Value | Used for |
|---|---|---|
| `--s-red` | `#DE131E` | primary CTA fill, eyebrows, active nav/lang, numeric markers, route lines, red CTA band, 2px accent rules, bullet dots, form focus border |
| `--s-red-dark` | `#B60F18` | hover fill of every red button |
| `--s-red-soft` | `#FDEBEC` | declared; currently unused — keep available, do not invent uses |
| `--s-ink` | `#111111` | headings, dark sections, footer background, body default text |
| `--s-char` | `#202124` | body copy, nav link rest colour, secondary text |
| `--s-grey` | `#F5F5F5` | alternating section background, image-box background, number ghost fill |
| `--s-line` | `#E5E5E5` | every hairline border and divider |
| mute (inline fallback) | `#898989` | inactive language button, "specs" micro-label, brands note |
| body-mid (inline fallback) | `#5A5A5A` | brand list line inside category cards |
| white | `#FFFFFF` | page background, cards, buttons on dark/red |

On dark (`#111111`) and red (`#DE131E`) sections:

- body text `rgba(255,255,255,.7)`
- CTA lead on red band `rgba(255,255,255,.85)`
- row dividers `rgba(255,255,255,.14)`
- card borders `rgba(255,255,255,.16)`
- ghost button border `rgba(255,255,255,.3)` (dark) / `rgba(255,255,255,.55)` (red band)
- decorative ellipse strokes `rgba(255,255,255,.5)` and `rgba(255,255,255,.35)` at container `opacity:.35`

No disabled state exists in the current design. If one is needed: 40% opacity, no colour change.

## 2. Typography

Families
- sans: `'WF Visual Sans Variable', 'Inter', system-ui, -apple-system, sans-serif`
- mono: `'WFVisualSans-Mono', 'Inconsolata', ui-monospace, SFMono-Regular, Menlo, monospace`
- `font-feature-settings: 'ss01' 1` on body, `-webkit-font-smoothing: antialiased`, `text-wrap: pretty`
- Weights used: 400 regular, 500 medium, 550 caption, 600 semibold. **Never 700+.**

Token roles (from the token layer)

| Token | Value |
|---|---|
| `--wf-eyebrow` | 500 15px/19.5px sans, tracking `+1.5px`, uppercase |
| `--wf-body-md` | 400 16px/25.6px sans (tracking -0.16px) |
| `--wf-body-md-strong` | 500 16px/25.6px sans |
| `--wf-body-sm` | 400 14px/22.4px sans |
| `--wf-body-sm-strong` | 500 14px/22.4px sans |
| `--wf-caption` | 550 12.8px/15.36px sans |
| `--wf-caption-mono` | 400 12px/18px mono |

Applied levels (exact declarations in the design)

| Level | Declaration |
|---|---|
| Home H1 | 600 `clamp(40px,5.1vw,78px)`/1.03, ls `-1.6px`, `max-width:15ch` |
| About H1 | 600 `clamp(38px,5.2vw,80px)`/1.02, ls `-2px`, `max-width:14ch` |
| Products H1 | 600 `clamp(36px,4.4vw,68px)`/1.04, ls `-1.5px`, `max-width:18ch` |
| Services / Why / How / Contact H1 | 600 `clamp(36px,4.6vw,72px)`/1.03, ls `-1.6px` (max-width 16–18ch) |
| Section H2 (standard) | 600 `clamp(34px,3.6vw,56px)`/1.06, ls `-1.2px` |
| Section H2 (split/narrow) | 600 `clamp(30px,3.2vw,48px)`/1.07, ls `-1px` … `-1.1px` |
| Red-band H2 | 600 `clamp(34px,3.8vw,58px)`/1.05, ls `-1.3px`, white |
| About pull-quote | 600 `clamp(28px,3.4vw,52px)`/1.15, ls `-1.2px`, `max-width:24ch`, white on ink |
| About lead | 500 `clamp(22px,2vw,28px)`/1.45, ls `-.6px` |
| Row H2 (services/how/why detail) | 500 `clamp(24px,2.3vw,34px)`/1.15, ls `-.8px` (why: `clamp(24px,2.4vw,36px)`) |
| Benefit title (dark home) | 500 24px/1.25, ls `-.5px` |
| Card H3 — category | 500 20px/1.25, ls `-.4px` |
| Card H3 — product row | 500 26px/1.2, ls `-.6px` |
| Card H3 — service | 500 22px/1.25, ls `-.5px` |
| Card H3 — process step | 500 19px/1.25, ls `-.4px` |
| Timeline item | 500 21px/1.25, ls `-.4px` |
| Customer chip | 500 18px/1.2, ls `-.3px` |
| Hero lead | 400 `clamp(17px,1.35vw,20px)`/1.65, `max-width:52ch`, `#202124` |
| Lead paragraph | 400 19px/1.7, `#202124` |
| Long-form paragraph (about/why) | 400 18px/1.75, `#202124` |
| Body | `--wf-body-md` |
| Body small | `--wf-body-sm` |
| Eyebrow | `--wf-eyebrow` + `letter-spacing:1.5px` + uppercase + red |
| Nav link | 500 14px/22.4px, ls `-.1px`, `#202124` |
| Mobile nav link | 500 26px/1.2, ls `-.7px` |
| Button (header) | 500 14px/1, ls `+.6px`, uppercase |
| Button (hero/section) | 500 15px/1, ls `+.8px`, uppercase |
| Caption / chip | `--wf-caption` + ls `.4px` (chips) / `1.1–1.4px` (labels), uppercase |
| Mono marker | `--wf-caption-mono`, ls `1px`, red (services rows override `font-size:14px`) |
| Ghost number (how-we-work) | 600 `clamp(44px,4.4vw,72px)`/1, ls `-2.4px`, fill `#F5F5F5`, `-webkit-text-stroke:1px #E5E5E5` |
| Why big number | 600 `clamp(40px,4vw,64px)`/1, ls `-2px`, red |

Type does not change size at breakpoints other than through `clamp()` (fluid). Only spacing changes. See `RESPONSIVE_SPEC.md`.

## 3. Spacing

Base rhythm 4px. Actual values in use:

- Container gutter: `32px` desktop/tablet, `20px` ≤720px
- Section padding (vertical): `112px` home sections · `96px` inner pages · `88px` page headers · `80px` contact/footer · `104px` red CTA band · `72px` design-system sections
- Section padding ≤1100px: `72px 32px` (rule targets `padding:112px`)
- Section padding ≤720px: `56px 20px` (targets 112/96/88px)
- Grid gaps: `20px` (4-up, 3-up, 5-up card grids) · `24px` (2-up grids, timeline, dark cards) · `12–14px` (chip rows) · `1px` (value-points hairline grid)
- Column gaps in split layouts: `64px` · `72px` · `80px` · `56px` · `40px` (row grids)
- Card padding: `24px` category card body · `28px` value point / process step / DS card · `32px` service card, product row body, contact side panels · `40px` RFQ form, products panels · `48px` success panel
- Vertical rhythm inside blocks: eyebrow→H2 `20px`; H1→lead `24–28px`; lead→CTA `32–40px`; section header→grid `48–56px`
- Hero: left column `padding:88px 0`, right column `padding:56px 0`
- Row items: services `44px 0`, how-detail & why `56px 0`, benefits `28px 0`
- Mobile section `gap` override: `36px` (`main section > div`)

## 4. Radius

- `4px` — buttons, chips, inputs, textarea, language buttons, hamburger, cookie buttons
- `8px` — all cards, panels, image boxes, hero floating card, cookie banner, dark/red inner cards
- `50%` — bullet dots (8px, 10px), map nodes, footer logo ring
- No other radii. Never round images beyond 8px.

## 5. Borders

- Hairline: `1px solid #E5E5E5` — cards, inputs, chips, section bottom edges, row dividers, header hamburger
- Section separators: `border-bottom:1px solid #E5E5E5` on nearly every `<section>`
- Accent rules: `2px solid #DE131E` — products availability block (left), how-we-work note (left), about timeline (top)
- Hero eyebrow rule: `44px × 2px` red block
- Card CTA rule: `18px × 1px` red block
- Nav underline: `2px solid transparent` → `#DE131E` on hover
- Success panel: `1px #E5E5E5` + `border-top:3px solid #DE131E`
- On dark: `1px rgba(255,255,255,.14/.16/.3/.55)` as listed in §1
- Footer logo ring: `3px solid #DE131E`, radius 50%, padding `12px 34px`

## 6. Shadows

Only four, all subtle:

| Use | Value |
|---|---|
| Header, scrolled | `0 1px 0 rgba(17,17,17,.09)` |
| Card hover (category, product row) | `0 18px 40px rgba(17,17,17,.09)` |
| Hero floating card | `var(--wf-shadow-layered, 0 12px 32px rgba(17,17,17,.08))` |
| Cookie banner | `0 20px 48px rgba(17,17,17,.14)` |

Nothing else casts a shadow. No shadow on buttons, inputs, images or sections.

## 7. Containers

- `max-width: 1400px; margin: 0 auto` on every section's inner wrapper (header, main, footer)
- Gutters: 32px (≥721px) / 20px (≤720px)
- Text measures (enforced with `ch`): hero H1 15ch · about H1 14ch · products H1 18ch · hero lead 52ch · section lead 44–64ch · long-form 56–62ch · pull-quote 24ch · brands note 80ch · footer tagline 34ch
- Hero minimum height: `min(760px, 86vh)`
- Page min height: `100vh` flex column, footer pinned after `flex:1` main
- `overflow-x: hidden` on `html, body`

## 8. Breakpoints (as implemented)

| Width | What changes |
|---|---|
| ≤1160px | desktop nav + header CTA hidden, hamburger shown, header height 72px, gutter 20px |
| ≤1100px | 3/4/5/6-column grids → 2 columns; asymmetric split grids → 1 column; 112px sections → `72px 32px`; `position:sticky` aside → static |
| ≤720px | all multi-column grids → 1 column; sections → `56px 20px`; inner card padding 40/48px → 28px; 21:9 image → 4:3; hero floating card becomes static block; cookie banner becomes full-width bottom bar |

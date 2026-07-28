# SONKO — Implementation guide

## What the design is built with (A: actually used)

| Concern | Reality |
|---|---|
| Markup | one component, seven conditionally rendered views |
| Styling | **inline styles only** + a ~40-line `<style>` block (reset, header scrolled state, reveal transition, 3 keyframes, 3 media queries) |
| Tokens | CSS custom properties (`--wf-*` from the type/colour token layer, `--s-*` for brand values) |
| Fonts | `WF Visual Sans Variable` → `Inter` fallback, `font-feature-settings:'ss01' 1`; mono `WFVisualSans-Mono` → `Inconsolata` |
| Layout | CSS Grid for every section split and card grid; Flexbox for rows, chips, buttons, card interiors |
| Fluid type | `clamp()` only |
| Ratios | `aspect-ratio` + `overflow:hidden` + `object-fit:cover` |
| Motion | CSS transitions, 3 `@keyframes`, one `IntersectionObserver` |
| Sticky | `position:sticky` on the header (`top:0`) and the contact aside (`top:120px`) |
| Graphics | hand-written inline SVG (map, process line, hero route, CTA ellipses) |
| Images | a placeholder web component in the design; plain `<img>` in the build |
| Icons | text glyphs |
| Routing | client state; instant scroll-to-top |

**Not used:** Tailwind, CSS modules, styled-components, Framer Motion, GSAP, Lottie, ScrollTrigger, parallax, an icon library, page transitions, hover image zoom, gradients (the only gradient-like thing is the 35%-opacity SVG ellipse pair on the red band).

## B: behaviours you may reproduce with other tech

| Behaviour | Faithful reproduction |
|---|---|
| Section reveal | Framer Motion `whileInView={{opacity:1,y:0}}`, `initial={{opacity:0,y:26}}`, `transition={{duration:.75, ease:[.16,1,.3,1]}}`, `viewport={{once:true, amount:.08}}` — or keep the IntersectionObserver + CSS class, which is lighter and pixel-identical |
| Header shrink | CSS `height` transition driven by a `scrolled` state flag (scroll listener, `passive:true`, threshold 24px). Do not use `backdrop-filter` |
| Route dashes | CSS `@keyframes` on `stroke-dashoffset` (`to{-1200}`), `linear infinite`. Never JS-driven |
| Node pulse | CSS keyframes on `opacity`+`transform` of a second circle |
| Card lift | CSS `:hover` `transform`+`box-shadow`. In Framer Motion use `whileHover={{y:-4}}` with the same 200ms ease-out |
| Ratio boxes | `aspect-ratio` (fallback: padding-top hack) — do not use fixed heights |
| About image overlap | `margin-bottom:-80px` on the image box + `padding-top:120px` on the next section; keep both or the rhythm breaks |
| Hairline divider grid | `gap:1px` + grey parent background + `overflow:hidden` — do not use per-cell borders (double lines) |
| Ghost number | `color:#F5F5F5` + `-webkit-text-stroke:1px #E5E5E5` |
| Mobile drawer | fixed overlay + body scroll lock; no slide animation exists — a 200ms fade is acceptable, a bounce is not |

## Tailwind mapping (if used)

Extend the theme with the real tokens instead of using defaults:
```js
colors:{ red:{DEFAULT:'#DE131E',dark:'#B60F18',soft:'#FDEBEC'},
         ink:'#111111', char:'#202124', grey:'#F5F5F5', line:'#E5E5E5',
         mute:'#898989', bodyMid:'#5A5A5A' },
borderRadius:{ sm:'4px', DEFAULT:'8px' },
boxShadow:{ head:'0 1px 0 rgba(17,17,17,.09)',
            card:'0 18px 40px rgba(17,17,17,.09)',
            float:'0 12px 32px rgba(17,17,17,.08)',
            cookie:'0 20px 48px rgba(17,17,17,.14)' },
maxWidth:{ container:'1400px' },
transitionTimingFunction:{ brand:'cubic-bezier(.16,1,.3,1)' },
screens:{ nav:'1160px', grid:'1100px', sm:'720px' }
```
Rules: no `rounded-xl`/`rounded-2xl`, no `shadow-lg`/`shadow-xl`, no `text-gray-*`, no `space-y-*` defaults where the spec gives a literal gap, no `container` plugin (it doesn't produce 1400/32/20).

## Build order

1. Tokens (`design-tokens.json` → CSS variables or Tailwind theme) + fonts
2. Header / MobileNav / Footer / CookieBanner shell with the sticky + scrolled behaviour
3. Button, SectionHeader, ImageSlot primitives
4. Home page top to bottom (hero first — it carries the identity)
5. Remaining six pages using `LAYOUT_SPEC.md`
6. Reveal observer + the four ambient SVG loops
7. RFQ form incl. success panel
8. Responsive passes at 1160 / 1100 / 720
9. `prefers-reduced-motion`, focus rings, alt text
10. Visual QA against `VISUAL_QA_CHECKLIST.md`

## Accessibility to add in the build (missing in the design file)

- Real `alt` text per image (photography briefs are in `LAYOUT_SPEC`/README)
- `:focus-visible` `outline:2px solid #DE131E; outline-offset:2px` on all interactive elements
- `aria-expanded` on the hamburger, focus trap + `Esc` in the drawer, body scroll lock
- Form: `for`/`id` pairs, `aria-describedby` for errors, `aria-live` on the success panel
- `prefers-reduced-motion` block from `MOTION_SPEC.md` §8

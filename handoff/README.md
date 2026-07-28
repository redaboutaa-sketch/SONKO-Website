# SONKO — Design → Replit handoff

Source of truth: `SONKO Website.dc.html` in this project (the approved Claude design).
Nothing in these files is a new design proposal. Every number was read out of that file.

## Read in this order

1. `DESIGN_SYSTEM.md` — colors, type, spacing, radius, borders, shadows, containers (literal values)
2. `LAYOUT_SPEC.md` — grid + section-by-section structure for all 7 pages
3. `MOTION_SPEC.md` — every animation, with trigger/duration/easing/states
4. `COMPONENT_SPEC.md` — component inventory, variants, hover/focus states, buttons, forms
5. `RESPONSIVE_SPEC.md` — real breakpoint transformations (1160 / 1100 / 720) + mobile spec
6. `IMPLEMENTATION_GUIDE.md` — which CSS/JS technique reproduces which effect
7. `VISUAL_QA_CHECKLIST.md` — screenshot comparison protocol and tolerances
8. `DESIGN_PHILOSOPHY.md` — why it feels premium, why rebuilds feel cheap, anti-patterns, master summary
9. `design-tokens.json` — machine-readable tokens

## What the design actually is (do not assume otherwise)

- **One page, client-side page switch.** Seven views (home, products, services, about, why, how, contact) plus an internal design-system view. Switching sets state and jumps scroll to top instantly.
- **No CSS framework.** Every style is an inline style on the element. No Tailwind, no utility classes, no BEM. Class-based styling appears only in one small `<style>` block for: body reset, the header scrolled state, the reveal transition, three `@keyframes`, and three media queries.
- **No animation library.** Motion = CSS transitions + CSS keyframes + one IntersectionObserver.
- **No icon library.** Arrows are the text glyph `→`. Menu is `≡`, close is `×`. Dots/lines are styled `<span>` elements. Maps and route lines are hand-written inline SVG.
- **Type comes from a token layer** (`--wf-*` CSS custom properties): `WF Visual Sans Variable` with `Inter` fallback and `font-feature-settings: 'ss01' 1`; mono is `WFVisualSans-Mono` / `Inconsolata`.
- **Images are a drop-in placeholder web component** (`image-slot`) whose default `src` is a remote photo. In Replit these become plain `<img>` inside a ratio box with `object-fit: cover`.

If Replit wants React + Tailwind + Framer Motion, that is fine — but the values in these files win over framework defaults. See `IMPLEMENTATION_GUIDE.md` §Mapping.

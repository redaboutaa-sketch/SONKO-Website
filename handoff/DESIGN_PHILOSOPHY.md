# SONKO — Design philosophy, and why a rebuild feels cheaper

## What makes this design read as premium

**1. Editorial asymmetry, never centred blocks.** Every split is off-balance on purpose: hero `1.05fr / 1fr`, value proposition `1fr / 1.15fr`, dark benefits `.85fr / 1.15fr`, buyers `.8fr / 1.2fr`, about `1fr / 1.2fr`, contact `1.25fr / .85fr`. Nothing is `50/50` except the three image↔text splits, and those are anchored by `align-items:center`. Centre-aligned hero text or equal columns instantly turns this into a template.

**2. Left-aligned type with hard measures.** Headlines are capped in `ch` (14–18ch), body in 44–62ch. The ragged right edge of a 15ch headline is the composition. Removing `max-width` and letting a headline run to 1400px is the single fastest way to lose the look.

**3. A tight type system with a weight ceiling of 600.** Large sizes with strongly negative tracking (-1.1px to -2px) and line-heights of 1.02–1.07 make headlines feel engineered. Body sits at 16/25.6 or 19/1.7. There is no 700/800 anywhere and no all-caps except eyebrows, micro-labels and buttons.

**4. Red as a scalpel.** `#DE131E` covers maybe 3% of pixels: CTA fills, eyebrows, active states, numbers, 1–2px rules, dots, route lines, and exactly two full-bleed red bands. Everything else is white, `#F5F5F5`, `#111111`. Spraying red into icons, headings or gradients cheapens it immediately.

**5. Hairlines instead of shadows.** Structure comes from `1px #E5E5E5`: section bottoms, card outlines, row dividers, and the 1px-gap grid where the grey parent shows through as the divider. Only four shadows exist in the whole site, all low-contrast. Card shadows everywhere = SaaS template.

**6. Backgrounds pace the scroll.** White → grey → white → ink → white → grey → white → red. Two neutrals plus ink plus the red band, alternating so the eye gets rhythm without decoration. Making every section white (or every section a card) flattens the pace.

**7. Generous, unequal vertical space.** 112px on home sections, 96px on inner pages, 88px page headers, 104/88px red bands, 44–56px row padding. Space is the luxury signal. Compressing to 64px everywhere is the most common "cheap" tell.

**8. Photography as structure, not decoration.** Ratios are deliberate and varied (4:5 portrait hero, 4:3 cards, 3:2 splits, 21:9 editorial about, 16:10 contact, 1:1-ish product cells). No overlays, no gradients, no filters, no hover zoom. The about image deliberately overlaps the next section by 80px. Uniform 16:9 rectangles with a dark gradient = stock-template look.

**9. Restrained, slow motion.** One 750ms reveal, a 250ms header shrink, 150–200ms hovers, and dash loops of 14–26s. Nothing bounces, nothing scales, nothing springs. It reads as controlled logistics.

**10. Two hand-drawn SVG moments.** The dashed route curve behind the hero image and the network map. They carry the "international trade" story without a single stock icon.

## Why a rebuild tends to feel static, less premium, template-like

Ranked by impact:

1. **The reveal is missing or fires on everything at once.** Without `opacity 0 → 1 / y 26 → 0` at 750ms with `cubic-bezier(.16,1,.3,1)`, the page is dead. Equally, a global stagger applied to grids removes the rhythm difference between grid-level and row-level reveals.
2. **The four ambient SVG loops are dropped** (hero route, two map routes, process line). They are the only continuous motion on the page; without them the site never breathes.
3. **The header doesn't shrink.** 88 → 66px with the hairline shadow is a felt, premium detail.
4. **Spacing is replaced by framework defaults.** `py-16` (64px) instead of 112px, `gap-6` instead of 20/24px, an 1152px container instead of 1400px, 16px gutters instead of 32px.
5. **Symmetry creeps in.** `grid-cols-2` instead of the fractional splits; centred hero text; equal card grids where the design uses 5-up and 4-up.
6. **Rounding and shadows inflate.** `rounded-2xl` + `shadow-lg` on every card instead of 8px + a single 40px-blur hover shadow.
7. **Type flattens.** Fixed 48px headlines instead of `clamp()`, tracking dropped to 0, weight bumped to 700, line-height 1.2 instead of 1.03.
8. **Measures removed.** Full-width paragraphs at 1400px, no `ch` caps.
9. **Photography homogenised.** All images the same ratio, gradient overlays added, hover zoom added, crops re-centred.
10. **Native form controls left unstyled** or swapped for a component library; focus glow instead of the single red border.
11. **Hairlines lost** — sections without their 1px bottom border, cards with borders *and* shadows, the 1px-gap grid rebuilt with per-cell borders (double lines).
12. **Mobile treated as a shrink** — cookie banner still floating over the CTA, hero card still absolutely positioned, 21:9 about image still 21:9, section padding still 112px.

---

# REPLIT IMPLEMENTATION MASTER SUMMARY

**1. What defines SONKO's visual identity**
White/near-black editorial B2B layout, one scalpel-red accent (`#DE131E`), hairline structure (`1px #E5E5E5`), 1400px container with 32px gutters, asymmetric fractional grids, 600-weight tightly tracked `clamp()` headlines with `ch` measures, 112/96/88px section rhythm, varied deliberate photo ratios, and slow logistics-flavoured motion.

**2. Techniques actually used**
CSS Grid + Flexbox, inline styles driven by CSS custom-property tokens, `clamp()`, `aspect-ratio` + `object-fit:cover`, `position:sticky`, inline SVG, CSS transitions, three `@keyframes`, one IntersectionObserver. No Tailwind, no Framer Motion, no icon library, no page transitions, no parallax in the source.

**3. What makes it feel dynamic**
The 750ms reveal placed per-element, the header shrink, four slow dash loops, two pulsing map nodes, and 150–200ms hover lifts on cards and buttons.

**4. Essential animations** (in priority order)
Section reveal → header 88/66 → hero route dashes → map routes + node pulse → process line → card lift → button colour + 1px lift.

**5. Essential layout rules**
1400/32/20 container. Keep every fractional split exactly. Keep `ch` measures. Keep 112/96/88 section padding and its 72/56 responsive steps. Keep radius at 4px and 8px only. Keep the four shadows and no others. Keep every section's 1px bottom hairline. Keep the about image's -80px overlap with the following section's +120px top padding.

**6. Essential responsive behaviours**
1160 → hamburger + 72px header; 1100 → grids to 2-up, splits to 1-up, 72px sections, sticky off; 720 → everything 1-up, 56/20 spacing, 21:9 → 4:3, hero card static, cookie banner becomes a bottom bar. Nothing is deleted at any width.

**7. What Replit must not change**
Colours, tracking, measures, ratios, section padding, grid fractions, easing curves and durations, the red-usage rule, the hairline system, card hierarchy (image → category → brands → label), native styled form fields, text-glyph arrows, and the two hand-authored SVGs.

**8. Where the detail lives**
`DESIGN_SYSTEM.md` (tokens) · `LAYOUT_SPEC.md` (all sections, all pages) · `MOTION_SPEC.md` (every animation) · `COMPONENT_SPEC.md` (components, buttons, forms) · `RESPONSIVE_SPEC.md` (breakpoint transformations) · `IMPLEMENTATION_GUIDE.md` (technique mapping + Tailwind theme) · `VISUAL_QA_CHECKLIST.md` (tolerances) · `design-tokens.json` (machine-readable).

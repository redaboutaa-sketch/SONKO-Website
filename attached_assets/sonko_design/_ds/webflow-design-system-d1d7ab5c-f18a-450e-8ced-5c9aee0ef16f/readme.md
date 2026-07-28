# Webflow Design System

An inspired interpretation of **Webflow's** marketing design language — the visual web development platform. The surface contrasts a deep near-black `#080808` primary against a generous white canvas, broken by a **five-stop chromatic accent system** (purple / pink / blue / orange / green) mapped to product categories, and anchored by the proprietary **WF Visual Sans** family used at restrained 500 / 600 weights with negative tracking.

> **Source.** This system was built from a single brand design-analysis document: `uploads/DESIGN-webflow.md`. **No codebase, GitHub repo, or Figma file was provided** — all tokens, components, and the UI kit are derived from that spec. If you have the real Webflow codebase or Figma, attach it and the kit can be made pixel-exact.

---

## Content fundamentals — how Webflow writes

- **Voice:** confident, professional, product-led. Reads like a serious platform, not a hype-y startup. Benefit-first, plain-spoken.
- **Person:** addresses the reader as **you** ("The site you want, without the dev wait"). The brand is "we/Webflow" but stays mostly implicit.
- **Casing:** sentence case everywhere — headlines, buttons, nav. The ONLY uppercase is the eyebrow label (15px / 1.5px tracking). No Title Case Headlines.
- **Headlines:** short, declarative, often a slight wordplay or rhythm ("Build it visually", "The site you want, without the dev wait"). Never end in a period.
- **CTAs:** action + reassurance. "Get started — it's free", "Start building — it's free". The em-dash qualifier is a recurring pattern.
- **Body copy:** tight, concrete, verb-forward ("Design, build, and launch responsive websites visually"). Avoids jargon and exclamation points.
- **Emoji:** none. The brand never uses emoji in product or marketing copy.
- **Numbers / specifics:** used in pricing and capability lists (CMS item counts, page limits) — concrete, never vague.
- **Vibe:** engineered, calm, in-control. Designers and developers are the audience; the copy respects their intelligence.

**Examples**
- Eyebrow: `WHY WEBFLOW` · `ONE PLATFORM` · `PRICING`
- Headline: *The site you want, without the dev wait*
- Lead: *Design, build, and launch responsive websites visually — with clean, production-ready code.*
- CTA: *Get started — it's free* / *Contact sales* / *Watch the demo*

---

## Visual foundations

**Color.** Near-black `#080808` (deeper than pure black, to read as branded) carries every primary CTA, heading, and the wordmark. White `#ffffff` is the canvas. A 1px hairline `#d8d8d8` does all dividing and card chrome. The brand's signature is the **five-stop chromatic palette** — purple `#7a3dff`, pink `#ed52cb`, blue `#3b89ff`, orange `#ff6b00`, green `#00d722` — each tied to a product category and used **only as full-saturation surface fills**, never as button backgrounds. A six-step ink scale (ink → body → body-mid → mute → mute-soft) handles text hierarchy.

**Type.** A single family across every role: WF Visual Sans Variable (substituted with **Inter** — see below). Weight ceiling is **600** — the brand never goes heavier than semibold. Negative tracking at display sizes (`-0.8px` at 80px). Uppercase eyebrows (15px / 500 / +1.5px) mark every section. A 550-weight caption is the signature badge style. Mono (WFVisualSans-Mono → **Inconsolata**) appears only for technical captions / code labels.

**Spacing & layout.** 4px base unit (with 2px sub-multiples). Section bands and card interiors sit at 32px. Wide, near edge-to-edge marketing container with 32px gutters. Category grid is 2/3-up with mixed spans; pricing is 3/4-up, collapsing to 1-up on mobile.

**Shape & radius.** Tight and engineered: **4px** for buttons and badges, **8px** for cards, **pill (9999px) reserved exclusively for circular icon buttons**. The brand never uses pill CTAs.

**Backgrounds.** Flat. White canvas or near-black polarity-flip bands — no gradients, no photography, no textures or patterns. Visual depth comes entirely from the chromatic category fills against white.

**Elevation & shadows.** The brand's only atmospheric effect is a **layered multi-stop drop-shadow** (5 stops, very low individual opacities) used to lift featured cards. Three escalating recipes: layered → layered-strong (pricing) → heavy modal. Default cards use a 1px hairline border with no shadow at all.

**Borders.** 1px solid hairline `#d8d8d8` — inputs, card chrome, dividers, table rows. No colored or thick borders; no left-accent-border cards.

**Cards.** Canvas surface, 8px radius, 1px hairline. Featured cards add the layered shadow. A polarity-flipped near-black variant exists for emphasis. Category cards are the exception — full-color fill, 8px radius, no border.

**Animation & states.** Restrained. Short ease transitions (~0.15s) on color/border. Hover = mild opacity drop on links, subtle lift on selected cards. Press = no aggressive shrink; the brand favors color/border shifts over bounces. No infinite decorative motion.

**Transparency & blur.** Minimal. White-on-dark text uses `rgba(255,255,255,0.7)` for secondary lines on the near-black band. No glass/blur effects.

**Imagery vibe.** No marketing photography in the spec — product UI is shown as clean, light, neutral screenshots inside 8px card chrome (16:9). The palette stays bright and high-contrast; nothing warm/grainy.

---

## Iconography

The source spec defines **no icon set** — there is no bundled icon font, sprite, or SVG library documented, and **no emoji or unicode glyphs** are used as brand iconography. Webflow's real product uses a custom line-icon set, but it was not provided here.

**Approach in this system:**
- The few glyphs needed (carousel arrows `←`/`→`, dropdown chevrons, the pricing checkmark) are plain text characters, kept minimal and monochrome.
- **Recommended substitute** when real icons are needed: **Lucide** (https://lucide.dev) — a clean 1.5–2px stroke line set that matches the engineered, restrained feel. Link from CDN and color with `currentColor` / ink. ⚠️ *This is a substitution flag — replace with Webflow's own icon set if you have access.*
- The "W" wordmark glyph in the nav/footer is a **typographic stand-in**, not the licensed logo. Drop the real Webflow logo SVG into `assets/` and reference it.

---

## ⚠️ Font substitution (action needed)

**WF Visual Sans Variable** and **WFVisualSans-Mono** are proprietary and not redistributable. Per the brand's own guidance, this system substitutes:
- **Display + body → Inter** (weights 400/500/600, `ss01` enabled), loaded from Google Fonts.
- **Mono → Inconsolata**, loaded from Google Fonts.

The token `--wf-font-sans` still names `'WF Visual Sans Variable'` first, so if you install the licensed font (add an `@font-face` in `tokens/fonts.css` + drop files in `assets/fonts/`) it takes over automatically with no other changes. **Please upload the real WF Visual Sans files if you have a license** so the system renders true-to-brand.

---

## Index / manifest

**Root**
- `styles.css` — global entry point (consumers link this). `@import` manifest only.
- `readme.md` — this file.
- `SKILL.md` — Agent Skills wrapper.

**`tokens/`** — CSS custom properties, imported by `styles.css`
- `fonts.css` · `colors.css` · `typography.css` · `spacing.css` · `radius.css` · `shadows.css`

**`components/`** — reusable React primitives (each: `.jsx` + `.d.ts` + `.prompt.md`, one `@dsCard` per dir)
- `core/` — **Button**, **IconButton**, **Input**, **Badge**, **Card**, **Eyebrow**
- `marketing/` — **CategoryCard**

**`guidelines/`** — foundation specimen cards (Design System tab)
- Type: display scale · body & lead · labels/captions/mono
- Colors: primary & ink · chromatic accents · semantic & support · text/surface neutrals
- Spacing: spacing scale · radius scale · elevation
- Brand: wordmark treatment · brand essence

**`ui_kits/`**
- `marketing/` — full Webflow-style homepage (NavBar, Hero, CategoryGrid, PricingSection, Footer). See its `README.md`.

**`assets/`** — drop logos / real product imagery / licensed fonts here (currently empty; see flags above).

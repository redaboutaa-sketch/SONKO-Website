# SONKO SEO QA Checklist

Use this checklist after deployment to `https://sonko.nl`.

---

## Per-Page Verification

For each URL below, verify all items.

### Dutch pages

#### https://sonko.nl/nl/
- [ ] HTTP 200
- [ ] `<html lang="nl">`
- [ ] `<title>` = "A-merk Frisdrank Groothandel & Internationale Handel | SONKO"
- [ ] `<meta name="description">` present and unique
- [ ] One `<h1>` on page
- [ ] `<link rel="canonical" href="https://sonko.nl/nl/">`
- [ ] `<link hreflang="nl-NL" href="https://sonko.nl/nl/">`
- [ ] `<link hreflang="en" href="https://sonko.nl/en/">`
- [ ] `<link hreflang="x-default" href="https://sonko.nl/nl/">`
- [ ] `<meta name="robots" content="index, follow">`
- [ ] `og:url` = `https://sonko.nl/nl/`
- [ ] `og:image` = `https://sonko.nl/og-image.jpg`
- [ ] `og:site_name` = `SONKO`
- [ ] `twitter:card` = `summary_large_image`
- [ ] JSON-LD Organization present
- [ ] JSON-LD WebSite present
- [ ] Included in sitemap.xml

#### https://sonko.nl/nl/producten
- [ ] HTTP 200 / `<html lang="nl">`
- [ ] `<title>` = "A-merk Frisdranken & Mineraalwater Groothandel | SONKO"
- [ ] Self-canonical present
- [ ] hreflang nl-NL → `/nl/producten`, en → `/en/products`
- [ ] BreadcrumbList JSON-LD: Home > Producten
- [ ] Included in sitemap.xml

#### https://sonko.nl/nl/diensten
- [ ] `<title>` = "Frisdrank Import, Export & Internationale Distributie | SONKO"
- [ ] hreflang en → `/en/services`
- [ ] BreadcrumbList JSON-LD: Home > Diensten

#### https://sonko.nl/nl/over-sonko
- [ ] `<title>` = "Over SONKO | Internationale Handel & Logistiek"
- [ ] hreflang en → `/en/about`

#### https://sonko.nl/nl/waarom-sonko
- [ ] `<title>` = "Waarom SONKO | Uw Internationale Drankenpartner"
- [ ] hreflang en → `/en/why-sonko`

#### https://sonko.nl/nl/werkwijze
- [ ] `<title>` = "Onze Werkwijze | Internationale Beverage Sourcing | SONKO"
- [ ] hreflang en → `/en/how-we-work`

#### https://sonko.nl/nl/contact
- [ ] `<title>` = "Offerte Aanvragen | A-merk Frisdrank Groothandel | SONKO"
- [ ] NAP present: Herengracht 449A, 1017 BR Amsterdam
- [ ] `href="tel:+31684132872"` present
- [ ] `href="mailto:ben@sonko.nl"` present
- [ ] hreflang en → `/en/contact`

---

### English pages

#### https://sonko.nl/en/
- [ ] `<html lang="en">`
- [ ] `<title>` = "International Soft Drinks Wholesaler & Trading Partner | SONKO"
- [ ] hreflang nl-NL → `/nl/`, x-default → `/nl/`

#### https://sonko.nl/en/products
- [ ] `<title>` = "Wholesale Soft Drinks & Mineral Water | SONKO"
- [ ] hreflang nl-NL → `/nl/producten`

#### https://sonko.nl/en/services
- [ ] `<title>` = "Soft Drinks Import, Export & Distribution | SONKO"
- [ ] hreflang nl-NL → `/nl/diensten`

#### https://sonko.nl/en/about
- [ ] `<title>` = "About SONKO | International Beverage Trading & Logistics"
- [ ] hreflang nl-NL → `/nl/over-sonko`

#### https://sonko.nl/en/why-sonko
- [ ] `<title>` = "Why SONKO | International Beverage Supply Partner"
- [ ] hreflang nl-NL → `/nl/waarom-sonko`

#### https://sonko.nl/en/how-we-work
- [ ] `<title>` = "International Beverage Sourcing Process | SONKO"
- [ ] hreflang nl-NL → `/nl/werkwijze`

#### https://sonko.nl/en/contact
- [ ] `<title>` = "Request a Quote | Wholesale Soft Drinks | SONKO"
- [ ] hreflang nl-NL → `/nl/contact`

---

## Static Files

- [ ] `https://sonko.nl/robots.txt` → HTTP 200, contains `Sitemap: https://sonko.nl/sitemap.xml`
- [ ] `https://sonko.nl/sitemap.xml` → HTTP 200, valid XML, 18 URLs
- [ ] `https://sonko.nl/favicon.ico` → HTTP 200, SONKO favicon (not Replit orange square)
- [ ] `https://sonko.nl/favicon-48x48.png` → HTTP 200
- [ ] `https://sonko.nl/apple-touch-icon.png` → HTTP 200
- [ ] `https://sonko.nl/site.webmanifest` → HTTP 200, `name: "SONKO"`, theme `#DE131E`
- [ ] `https://sonko.nl/og-image.jpg` → HTTP 200, 1200×630
- [ ] `https://sonko.nl/sonko-logo.png` → HTTP 200 (used in Organization JSON-LD)

---

## Redirect Verification

- [ ] `http://sonko.nl` → 301 → `https://sonko.nl/nl/`
- [ ] `https://www.sonko.nl` → 301 → `https://sonko.nl/nl/`
- [ ] `https://sonko.nl/` → 301/302 → `https://sonko.nl/nl/`
- [ ] `https://www.sonko.nl/en/products` → `https://sonko.nl/en/products` (path preserved)

---

## Favicon Visual Check

- [ ] Chrome tab shows SONKO favicon (red oval S mark)
- [ ] Safari tab shows SONKO favicon
- [ ] Mobile browser shows SONKO favicon
- [ ] No Replit orange square anywhere

---

## Structured Data Validation

Use https://validator.schema.org or Google Rich Results Test:
- [ ] Organization schema valid on any page
- [ ] WebSite schema valid on any page
- [ ] BreadcrumbList valid on inner pages (e.g. `/nl/producten`)
- [ ] No fake Review, AggregateRating, or Product schema

---

## Google Search Console

- [ ] Domain property `sonko.nl` verified
- [ ] Sitemap submitted: `https://sonko.nl/sitemap.xml`
- [ ] No "noindex" coverage warnings on commercial pages
- [ ] No hreflang errors flagged
- [ ] Favicon visible in GSC (may take days after first crawl)

---

## Core Web Vitals (post-deploy)

- [ ] Run PageSpeed Insights on `https://sonko.nl/nl/`
- [ ] LCP < 2.5s (hero image preloaded, no lazy-load on LCP element)
- [ ] CLS < 0.1 (image dimensions reserved in components)
- [ ] INP < 200ms

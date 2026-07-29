# SONKO SEO Implementation

**Domain:** https://sonko.nl  
**Implemented:** 2026-07-29  
**Stack:** React + Vite (SPA), Express API server, Wouter routing

---

## 1. Canonical Domain

Single canonical hostname: **https://sonko.nl** (non-www, HTTPS).

All variants redirect to it at DNS/hosting level after deployment:
- `http://sonko.nl/*` → `https://sonko.nl/*`
- `http://www.sonko.nl/*` → `https://sonko.nl/*`
- `https://www.sonko.nl/*` → `https://sonko.nl/*`

Root `/` client-side redirects to `/nl/` (Wouter `<Redirect>`).

---

## 2. URL Architecture

### Dutch (primary)
| Path | Page |
|------|------|
| `/nl/` | Home |
| `/nl/producten` | Producten |
| `/nl/diensten` | Diensten |
| `/nl/over-sonko` | Over SONKO |
| `/nl/waarom-sonko` | Waarom SONKO |
| `/nl/werkwijze` | Werkwijze |
| `/nl/contact` | Contact & Offerte |
| `/nl/privacy` | Privacyverklaring |
| `/nl/cookies` | Cookiebeleid |

### English
| Path | Page |
|------|------|
| `/en/` | Home |
| `/en/products` | Products |
| `/en/services` | Services |
| `/en/about` | About |
| `/en/why-sonko` | Why SONKO |
| `/en/how-we-work` | How We Work |
| `/en/contact` | Contact & Quote |
| `/en/privacy` | Privacy Policy |
| `/en/cookies` | Cookie Policy |

---

## 3. Redirects

Implemented client-side via Wouter:
- `/` → `/nl/`

Server-level (www/HTTP) redirects must be configured at the hosting layer (Replit Custom Domain or reverse proxy) after DNS connection.

---

## 4. Title Strategy

Format: `[Page-specific keyword phrase] | SONKO`  
Exception: pages where SONKO appears naturally mid-title (About, Why SONKO).

### Dutch titles
| Page | Title |
|------|-------|
| Home | A-merk Frisdrank Groothandel & Internationale Handel \| SONKO |
| Producten | A-merk Frisdranken & Mineraalwater Groothandel \| SONKO |
| Diensten | Frisdrank Import, Export & Internationale Distributie \| SONKO |
| Over SONKO | Over SONKO \| Internationale Handel & Logistiek |
| Waarom SONKO | Waarom SONKO \| Uw Internationale Drankenpartner |
| Werkwijze | Onze Werkwijze \| Internationale Beverage Sourcing \| SONKO |
| Contact | Offerte Aanvragen \| A-merk Frisdrank Groothandel \| SONKO |

### English titles
| Page | Title |
|------|-------|
| Home | International Soft Drinks Wholesaler & Trading Partner \| SONKO |
| Products | Wholesale Soft Drinks & Mineral Water \| SONKO |
| Services | Soft Drinks Import, Export & Distribution \| SONKO |
| About | About SONKO \| International Beverage Trading & Logistics |
| Why SONKO | Why SONKO \| International Beverage Supply Partner |
| How We Work | International Beverage Sourcing Process \| SONKO |
| Contact | Request a Quote \| Wholesale Soft Drinks \| SONKO |

---

## 5. Hreflang Implementation

Implemented in `src/components/seo/SEO.tsx` via `useEffect` DOM manipulation.

Every page injects three `<link rel="alternate">` tags:
```html
<link rel="alternate" hreflang="nl-NL" href="https://sonko.nl/nl/[page]" />
<link rel="alternate" hreflang="en"    href="https://sonko.nl/en/[page]" />
<link rel="alternate" hreflang="x-default" href="https://sonko.nl/nl/[page]" />
```

`x-default` points to the NL canonical (primary market = Netherlands).

Slug equivalence map in `SEO.tsx`:
```
/nl/producten    ↔  /en/products
/nl/diensten     ↔  /en/services
/nl/over-sonko   ↔  /en/about
/nl/waarom-sonko ↔  /en/why-sonko
/nl/werkwijze    ↔  /en/how-we-work
/nl/contact      ↔  /en/contact
/nl/privacy      ↔  /en/privacy
/nl/cookies      ↔  /en/cookies
```

---

## 6. Sitemap

**File:** `artifacts/sonko-website/public/sitemap.xml`  
**URL:** https://sonko.nl/sitemap.xml  

- 18 URLs (9 NL + 9 EN)
- Includes `<xhtml:link>` hreflang annotations per URL
- Static file served by Vite at build time
- `lastmod` = 2026-07-29 (update on major content changes)
- Does NOT include: API routes, redirects, 404, Replit dev URLs

---

## 7. Robots.txt

**File:** `artifacts/sonko-website/public/robots.txt`

```
User-agent: *
Allow: /

Sitemap: https://sonko.nl/sitemap.xml
```

---

## 8. Structured Data (JSON-LD)

Injected by `SEO.tsx` into `<head>` via DOM on every page:

### Organization (all pages)
```json
{
  "@type": "Organization",
  "name": "SONKO",
  "url": "https://sonko.nl/",
  "logo": "https://sonko.nl/sonko-logo.png",
  "email": "ben@sonko.nl",
  "telephone": "+31684132872",
  "address": {
    "streetAddress": "Herengracht 449A",
    "postalCode": "1017 BR",
    "addressLocality": "Amsterdam",
    "addressCountry": "NL"
  }
}
```

### WebSite (all pages)
```json
{
  "@type": "WebSite",
  "url": "https://sonko.nl/",
  "name": "SONKO",
  "alternateName": "SONKO - Your International Soft Drinks Partner"
}
```

### BreadcrumbList (inner pages only)
Auto-generated from route. Example for `/nl/producten`:
```json
{
  "@type": "BreadcrumbList",
  "itemListElement": [
    { "position": 1, "name": "Home", "item": "https://sonko.nl/nl/" },
    { "position": 2, "name": "Producten", "item": "https://sonko.nl/nl/producten" }
  ]
}
```

---

## 9. Open Graph

Set per-page by `SEO.tsx`:
- `og:title` — page title
- `og:description` — page meta description
- `og:type` — `website`
- `og:url` — canonical URL of current page
- `og:image` — `https://sonko.nl/og-image.jpg` (1200×630)
- `og:site_name` — `SONKO`
- `og:locale` — `nl_NL` or `en_GB`

Social sharing image: `/og-image.jpg` — SONKO branded, 1200×630px.

---

## 10. Favicon & Site Identity

| File | Description |
|------|-------------|
| `/favicon.ico` | Multi-size ICO (16/32/48px) |
| `/favicon-32x32.png` | Standard browser tab |
| `/favicon-48x48.png` | Google Search minimum |
| `/favicon-96x96.png` | High-DPI |
| `/favicon-192x192.png` | Android PWA |
| `/favicon-512x512.png` | PWA splash |
| `/apple-touch-icon.png` | 180×180, iOS |
| `/site.webmanifest` | PWA manifest, theme `#DE131E` |

All Replit default favicons replaced with SONKO-branded assets.

---

## 11. HTML Lang Attribute

`<html lang="nl">` or `<html lang="en">` — set dynamically per route in `SEO.tsx` via `document.documentElement.lang = locale`.

---

## 12. Google Search Console Instructions

After connecting `sonko.nl` to your hosting:

1. Go to https://search.google.com/search-console
2. Add a **Domain property** for `sonko.nl`
3. Verify via DNS TXT record (preferred) or HTML file
4. If using HTML file verification, place it at `artifacts/sonko-website/public/google[TOKEN].html`
5. Submit sitemap: `https://sonko.nl/sitemap.xml`
6. Request indexing of `https://sonko.nl/nl/`

To add Google Analytics verification or GSC HTML tag:
- Open `artifacts/sonko-website/index.html`
- Add `<meta name="google-site-verification" content="YOUR_TOKEN" />` inside `<head>`

---

## 13. Remaining Actions After DNS/Domain Connection

- [ ] Configure www → non-www redirect at hosting/DNS level
- [ ] Configure HTTP → HTTPS redirect at hosting level
- [ ] Verify `https://sonko.nl/robots.txt` returns HTTP 200
- [ ] Verify `https://sonko.nl/sitemap.xml` returns HTTP 200
- [ ] Verify `https://sonko.nl/favicon.ico` returns HTTP 200
- [ ] Add `VITE_SITE_URL=https://sonko.nl` env var if dynamic URL generation is added
- [ ] Submit sitemap in Google Search Console
- [ ] Add GSC verification meta tag when token is received
- [ ] Update `lastmod` in `sitemap.xml` after future content updates
- [ ] Set up Google Analytics 4 (`VITE_GA_MEASUREMENT_ID`) — see Task #2

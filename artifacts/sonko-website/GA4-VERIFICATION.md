# GA4 Event Verification — Pre-Launch Checklist

Before SONKO goes live, complete these steps to confirm all conversion events
appear in the GA4 Real-Time or DebugView report.

---

## Prerequisites

| Item | What to check |
|---|---|
| `VITE_GA_MEASUREMENT_ID` secret | Must be set in Replit Secrets to your real GA4 Measurement ID (format: `G-XXXXXXXXXX`). |
| Production domain | GA is intentionally **blocked** on all `.replit.dev`, `.repl.co`, and `.replit.app` origins. Events only fire when the site is served from **sonko.nl** (or another non-Replit domain). |
| GA4 property | Open [analytics.google.com](https://analytics.google.com), go to **Reports → Realtime** (or **Admin → DebugView**). |

---

## Step 1 — Enable DebugView (recommended)

DebugView gives event-by-event detail, far easier to read than Realtime.

1. Install the **[Google Analytics Debugger](https://chrome.google.com/webstore/detail/google-analytics-debugger/jnkmfdileelhofjcijamephohjechhna)** Chrome extension and enable it.
2. Open the production site (`https://sonko.nl`) in that browser.
3. In GA4 → **Admin → DebugView**, your device should appear within ~30 s.

---

## Step 2 — Cookie consent gate

**Test that GA does NOT fire without consent:**

1. Open the site in an Incognito window (clears `localStorage`).
2. The cookie banner appears — click **"Essential only"**.
3. Navigate around, click phone/email links, try language switching.
4. DebugView / Realtime should show **zero custom events**.

**Test that GA DOES fire after consent:**

1. Open a fresh Incognito window.
2. Cookie banner appears — click **"Accept all"**.
3. DebugView should show a `page_view` event within seconds.

---

## Step 3 — Event checklist

Perform each action below and confirm the named event appears in DebugView.

### `request_quote_submit`
1. Go to `/en/contact` (or `/nl/contact`).
2. Fill in all required fields and check the consent checkbox.
3. Submit the form.
4. ✅ Expect: `request_quote_submit` + `contact_submit`, both with `language: "en"` (or `"nl"`).

### `phone_click`
Click any phone number link (`+31 6 84132872`) found in:
- Contact page aside panel (EN and NL)
- Footer — column 1 and column 4
- Mobile nav drawer (open hamburger menu)

✅ Expect: `phone_click` with `language` param each time.

### `email_click`
Click any email link (`ben@sonko.nl`) found in:
- Contact page aside panel (EN and NL)
- Footer — column 1 and column 4
- Mobile nav drawer

✅ Expect: `email_click` with `language` param each time.

### `language_switch`
1. While on the EN site, click **NL** in the header or footer.
2. While on the NL site, click **EN** in the header or footer.

✅ Expect: `language_switch` with `from_language` and `to_language` params.

---

## Step 4 — Verify no dev-origin pollution

After finishing tests, check the GA4 **Realtime → Event count by Event name** table
and confirm there are no duplicate events arriving from `localhost` or Replit
preview URLs — all `page_location` values should start with `https://sonko.nl`.

---

## Troubleshooting

| Symptom | Likely cause |
|---|---|
| No events at all | `VITE_GA_MEASUREMENT_ID` is missing or wrong; or you are testing on a `.replit.app` / `.replit.dev` domain |
| Events fire without consent | `initGA()` called outside the `handleAccept` path — re-check `CookieBanner.tsx` |
| `language_switch` missing | Clicking the **current** locale doesn't fire (by design — the guard `targetLocale !== locale` prevents no-op fires) |
| Duplicate `page_view` | Should not happen — `send_page_view: false` is set in the GA config; verify no other gtag snippet is present |

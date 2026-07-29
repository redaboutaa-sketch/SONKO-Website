/**
 * SONKO – Google Analytics 4 utility
 *
 * GDPR-compliant: GA is loaded ONLY when the user has accepted analytics
 * cookies (localStorage key "sonko-cookie-consent" === "all").
 * All public functions are safe to call before GA is initialised —
 * they silently no-op when gtag is not available.
 *
 * page_view events are fired manually via trackEvent() / trackPageView()
 * so we never rely on GA's own send_page_view (avoids duplicates and lets
 * us include language / title params).
 */

const GA_ID = import.meta.env.VITE_GA_MEASUREMENT_ID as string | undefined;

declare global {
  interface Window {
    dataLayer: unknown[];
    gtag: (...args: unknown[]) => void;
  }
}

/** True once the gtag script has been injected */
let gaLoaded = false;

/**
 * Returns true when running on a Replit preview/dev domain or localhost.
 * GA must never send data from these origins — it would pollute the
 * production GA4 property with development traffic.
 */
function isDevOrigin(): boolean {
  const host = window.location.hostname;
  return (
    host === 'localhost' ||
    host === '127.0.0.1' ||
    host.endsWith('.replit.dev') ||
    host.endsWith('.repl.co') ||
    host.endsWith('.replit.app') // deployed preview subdomains
  );
}

/** Inject the gtag.js script and configure GA4 */
export function initGA(): void {
  if (!GA_ID || gaLoaded || isDevOrigin()) return;
  gaLoaded = true;

  // Bootstrap dataLayer + gtag shim before the script loads so any
  // queued events (e.g. the immediate page_view from SEO.tsx) are not lost.
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    // page_view fired manually — prevents duplicate on first load
    send_page_view: false,
    // Always attribute to the production domain, never the Replit dev URL
    linker: { domains: ['sonko.nl'] },
  });

  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  script.async = true;
  document.head.appendChild(script);
}

/**
 * Call on app mount — initialises GA if the user already accepted cookies
 * during a previous session.
 */
export function initGAFromConsent(): void {
  const consent = localStorage.getItem('sonko-cookie-consent');
  if (consent === 'all') initGA();
}

/** Fire a GA4 page_view event (always uses the production hostname). */
export function trackPageView(path: string, title?: string): void {
  if (!window.gtag) return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title ?? document.title,
    page_location: `https://sonko.nl${path}`,
  });
}

/** Fire a custom GA4 event. Safe to call before consent — silently ignored. */
export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  if (!window.gtag) return;
  window.gtag('event', eventName, params ?? {});
}

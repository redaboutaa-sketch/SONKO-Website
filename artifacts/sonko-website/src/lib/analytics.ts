/**
 * SONKO – Google Analytics 4 utility
 *
 * - GA is loaded only when the user has accepted analytics cookies
 *   (localStorage key "sonko-cookie-consent" === "all")
 * - All public functions are safe to call before GA is initialised
 *   (they silently no-op when gtag is not available)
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

/** Inject the gtag.js script and configure GA4 */
export function initGA(): void {
  if (!GA_ID || gaLoaded) return;
  gaLoaded = true;

  // Bootstrap dataLayer + gtag shim before script loads
  window.dataLayer = window.dataLayer ?? [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer.push(args);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, {
    send_page_view: false, // we fire page views manually on route change
  });

  // Load the script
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

/** Fire a GA4 page_view event */
export function trackPageView(path: string, title?: string): void {
  if (!window.gtag) return;
  window.gtag('event', 'page_view', {
    page_path: path,
    page_title: title ?? document.title,
  });
}

/** Fire a custom GA4 event */
export function trackEvent(
  eventName: string,
  params?: Record<string, unknown>
): void {
  if (!window.gtag) return;
  window.gtag('event', eventName, params ?? {});
}

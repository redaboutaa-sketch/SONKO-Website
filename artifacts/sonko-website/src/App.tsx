import { useEffect } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, Redirect, useLocation } from 'wouter';
import { initGAFromConsent, trackPageView } from '@/lib/analytics';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CookieBanner } from '@/components/layout/CookieBanner';

// Dutch pages
import HomeNL from '@/pages/nl/Home';
import ProductsNL from '@/pages/nl/Products';
import ServicesNL from '@/pages/nl/Services';
import AboutNL from '@/pages/nl/About';
import WhySonkoNL from '@/pages/nl/WhySonko';
import HowWeWorkNL from '@/pages/nl/HowWeWork';
import ContactNL from '@/pages/nl/Contact';
import PrivacyNL from '@/pages/nl/Privacy';
import CookiesNL from '@/pages/nl/Cookies';

// English pages
import HomeEN from '@/pages/en/Home';
import ProductsEN from '@/pages/en/Products';
import ServicesEN from '@/pages/en/Services';
import AboutEN from '@/pages/en/About';
import WhySonkoEN from '@/pages/en/WhySonko';
import HowWeWorkEN from '@/pages/en/HowWeWork';
import ContactEN from '@/pages/en/Contact';
import PrivacyEN from '@/pages/en/Privacy';
import CookiesEN from '@/pages/en/Cookies';

import NotFound from '@/pages/not-found';
import AdminPage from '@/pages/Admin';

const queryClient = new QueryClient();

function scanReveal() {
  const els = document.querySelectorAll('[data-reveal]:not([data-in="1"])');
  if (els.length === 0) return;
  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).setAttribute('data-in', '1');
          obs.unobserve(e.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
  );
  els.forEach((el) => obs.observe(el));
}

function RevealObserver() {
  const [location] = useLocation();

  useEffect(() => {
    // Add reveal-ready class so CSS transitions are armed
    document.documentElement.classList.add('reveal-ready');
    // Initial scan
    scanReveal();
    // Rescan periodically to pick up newly rendered content
    const interval = setInterval(scanReveal, 700);
    return () => clearInterval(interval);
  }, []);

  // Rescan on every route change
  useEffect(() => {
    // Scroll to top instantly on route change
    window.scrollTo({ top: 0, behavior: 'auto' });
    // Give the new page a frame to render, then scan
    requestAnimationFrame(() => {
      requestAnimationFrame(scanReveal);
    });
  }, [location]);

  return null;
}

function GAObserver() {
  const [location] = useLocation();

  useEffect(() => {
    initGAFromConsent();
  }, []);

  useEffect(() => {
    trackPageView(location);
  }, [location]);

  return null;
}

function RootRedirect() {
  return <Redirect to="/nl" />;
}

function Router() {
  return (
    <>
      <RevealObserver />
      <GAObserver />
      <Header />
      <main>
        <Switch>
          {/* Root redirect */}
          <Route path="/" component={RootRedirect} />
          
          {/* Dutch routes */}
          <Route path="/nl" component={HomeNL} />
          <Route path="/nl/producten" component={ProductsNL} />
          <Route path="/nl/diensten" component={ServicesNL} />
          <Route path="/nl/over-sonko" component={AboutNL} />
          <Route path="/nl/waarom-sonko" component={WhySonkoNL} />
          <Route path="/nl/werkwijze" component={HowWeWorkNL} />
          <Route path="/nl/contact" component={ContactNL} />
          <Route path="/nl/privacy" component={PrivacyNL} />
          <Route path="/nl/cookies" component={CookiesNL} />
          
          {/* English routes */}
          <Route path="/en" component={HomeEN} />
          <Route path="/en/products" component={ProductsEN} />
          <Route path="/en/services" component={ServicesEN} />
          <Route path="/en/about" component={AboutEN} />
          <Route path="/en/why-sonko" component={WhySonkoEN} />
          <Route path="/en/how-we-work" component={HowWeWorkEN} />
          <Route path="/en/contact" component={ContactEN} />
          <Route path="/en/privacy" component={PrivacyEN} />
          <Route path="/en/cookies" component={CookiesEN} />
          
          {/* 404 */}
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}

function AdminRouter() {
  return (
    <Switch>
      <Route path="/admin" component={AdminPage} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Switch>
            <Route path="/admin" component={AdminRouter} />
            <Route component={Router} />
          </Switch>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

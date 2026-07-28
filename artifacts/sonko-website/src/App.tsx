import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { Route, Switch, Router as WouterRouter, Redirect } from 'wouter';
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

const queryClient = new QueryClient();

function RootRedirect() {
  return <Redirect to="/nl" />;
}

function Router() {
  return (
    <>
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

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

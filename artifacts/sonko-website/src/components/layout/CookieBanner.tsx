import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';

export function CookieBanner() {
  const locale = useLocale();
  const t = useTranslations(locale);
  const [visible, setVisible] = useState(false);
  
  useEffect(() => {
    const consent = localStorage.getItem('sonko-cookie-consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);
  
  const handleAccept = () => {
    localStorage.setItem('sonko-cookie-consent', 'all');
    setVisible(false);
  };
  
  const handleEssential = () => {
    localStorage.setItem('sonko-cookie-consent', 'essential');
    setVisible(false);
  };
  
  if (!visible) return null;
  
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 animate-in slide-in-from-bottom">
      <div className="container mx-auto max-w-4xl">
        <div className="bg-white border border-border rounded-md shadow-lg p-6">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="text-sm text-foreground flex-1">
              {t.cookieText}
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
              <Button
                onClick={handleAccept}
                className="w-full sm:w-auto"
                data-testid="button-cookie-accept"
              >
                {t.cookieAccept}
              </Button>
              <Button
                onClick={handleEssential}
                variant="outline"
                className="w-full sm:w-auto"
                data-testid="button-cookie-essential"
              >
                {t.cookieEssential}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

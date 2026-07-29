import { useState, useEffect } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { initGA } from '@/lib/analytics';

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
    // Load GA now that the user has accepted analytics cookies
    initGA();
  };

  const handleDecline = () => {
    localStorage.setItem('sonko-cookie-consent', 'essential');
    setVisible(false);
    // GA is never initialised — no tracking occurs
  };

  if (!visible) return null;

  return (
    <>
      <style>{`
        .s-cookie-banner {
          position: fixed;
          left: 24px;
          bottom: 24px;
          z-index: 65;
          max-width: 440px;
          background: #fff;
          border: 1px solid #E5E5E5;
          border-radius: 8px;
          padding: 24px;
          box-shadow: 0 20px 48px rgba(17,17,17,.14);
        }
        @media (max-width: 720px) {
          .s-cookie-banner {
            left: 0;
            right: 0;
            bottom: 0;
            max-width: none;
            border-radius: 0;
            border-left: none;
            border-right: none;
            border-bottom: none;
          }
        }
        .s-cookie-accept {
          padding: 13px 20px;
          background: #DE131E;
          color: #fff;
          border: none;
          border-radius: 4px;
          font-weight: 500;
          font-size: 14px;
          cursor: pointer;
          transition: background .15s ease;
          font-family: inherit;
        }
        .s-cookie-accept:hover { background: #B60F18; }
        .s-cookie-decline {
          padding: 13px 20px;
          border: 1px solid #E5E5E5;
          background: #fff;
          color: #111111;
          border-radius: 4px;
          font-weight: 500;
          font-size: 14px;
          cursor: pointer;
          transition: border-color .15s ease;
          font-family: inherit;
        }
        .s-cookie-decline:hover { border-color: #111111; }
        .s-cookie-accept:focus-visible,
        .s-cookie-decline:focus-visible {
          outline: 2px solid #DE131E;
          outline-offset: 2px;
        }
      `}</style>

      <div className="s-cookie-banner" role="dialog" aria-label="Cookie consent">
        <p style={{ fontSize: '14px', color: '#202124', marginBottom: '18px', lineHeight: '22.4px' }}>
          {t.cookieText}
        </p>
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button
            className="s-cookie-accept"
            onClick={handleAccept}
            data-testid="button-cookie-accept"
          >
            {t.cookieAccept}
          </button>
          <button
            className="s-cookie-decline"
            onClick={handleDecline}
            data-testid="button-cookie-essential"
          >
            {t.cookieEssential}
          </button>
        </div>
      </div>
    </>
  );
}

import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';

export default function NotFound() {
  const locale = useLocale();
  const t = useTranslations(locale);
  
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-white">
      <div className="text-center px-4">
        <h1 className="text-6xl font-bold text-primary mb-4">404</h1>
        <h2 className="text-2xl font-bold mb-4">{t.notFoundHeading}</h2>
        <p className="text-muted-foreground mb-8 max-w-md">
          {t.notFoundText}
        </p>
        <Button asChild data-testid="button-back-home">
          <Link href={`/${locale}`}>
            {t.notFoundButton}
          </Link>
        </Button>
      </div>
    </div>
  );
}

import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';

export default function CookiesNL() {
  const locale = useLocale();
  const t = useTranslations(locale);
  
  return (
    <>
      <SEO
        title="Cookiebeleid | SONKO"
        description="Lees het cookiebeleid van SONKO en hoe wij cookies gebruiken op onze website."
        locale={locale}
      />
      
      <section className="bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t.cookieHeroHeading}</h1>
            <p className="text-lg text-muted-foreground mb-12">
              {t.cookieIntro}
            </p>
            
            <div className="prose prose-lg max-w-none">
              <div dangerouslySetInnerHTML={{ __html: t.cookieContent.replace(/\n/g, '<br/>').replace(/## /g, '<h2 class="text-2xl font-bold mt-8 mb-4">').replace(/### /g, '<h3 class="text-xl font-bold mt-6 mb-3">').replace(/<br\/><br\/>/g, '</h2>').replace(/<br\/><br\/>/g, '</h3>') }} />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

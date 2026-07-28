import { useState } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { useSubmitRfq } from '@workspace/api-client-react';
import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import { Link } from 'wouter';

export default function ContactNL() {
  const locale = useLocale();
  const t = useTranslations(locale);
  const submitRfq = useSubmitRfq();
  
  const [formData, setFormData] = useState({
    company: '',
    contactName: '',
    email: '',
    phone: '',
    country: '',
    products: '',
    estimatedQuantity: '',
    destination: '',
    preferredDeliveryDate: '',
    message: '',
    consent: false,
  });
  
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    
    // Basic validation
    if (!formData.company || !formData.contactName || !formData.email || !formData.country || !formData.products || !formData.consent) {
      setError(locale === 'nl' ? 'Vul alle verplichte velden in.' : 'Please fill in all required fields.');
      return;
    }
    
    submitRfq.mutate(
      {
        data: {
          language: locale,
          company: formData.company,
          contactName: formData.contactName,
          email: formData.email,
          phone: formData.phone || null,
          country: formData.country,
          products: formData.products,
          estimatedQuantity: formData.estimatedQuantity || null,
          destination: formData.destination || null,
          preferredDeliveryDate: formData.preferredDeliveryDate || null,
          message: formData.message || null,
          consent: formData.consent,
        },
      },
      {
        onSuccess: () => {
          setSuccess(true);
          setFormData({
            company: '',
            contactName: '',
            email: '',
            phone: '',
            country: '',
            products: '',
            estimatedQuantity: '',
            destination: '',
            preferredDeliveryDate: '',
            message: '',
            consent: false,
          });
        },
        onError: () => {
          setError(t.formError);
        },
      }
    );
  };
  
  return (
    <>
      <SEO
        title="Contact & Offerte"
        description="Vraag een offerte aan of neem contact op met ons handelsteam. Wij reageren binnen 24 uur."
        locale={locale}
      />
      
      {/* Hero */}
      <section className="bg-white py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-4xl lg:text-5xl font-bold mb-6">{t.contactHeroHeading}</h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              {t.contactIntro}
            </p>
          </div>
        </div>
      </section>
      
      {/* Contact Form + Info */}
      <section className="bg-muted py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Form */}
            <div className="lg:col-span-2">
              <form onSubmit={handleSubmit} className="bg-white p-8 rounded-md border border-border space-y-6">
                {success && (
                  <div className="p-4 bg-green-50 border border-green-200 rounded-md text-green-800" data-testid="form-success">
                    {t.formSuccess}
                  </div>
                )}
                
                {error && (
                  <div className="p-4 bg-red-50 border border-red-200 rounded-md text-red-800" data-testid="form-error">
                    {error}
                  </div>
                )}
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="company">{t.formCompany} *</Label>
                    <Input
                      id="company"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      required
                      data-testid="input-company"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="contactName">{t.formContactName} *</Label>
                    <Input
                      id="contactName"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      required
                      data-testid="input-contact-name"
                    />
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="email">{t.formEmail} *</Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      required
                      data-testid="input-email"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="phone">{t.formPhone}</Label>
                    <Input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      data-testid="input-phone"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="country">{t.formCountry} *</Label>
                  <Input
                    id="country"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    required
                    data-testid="input-country"
                  />
                </div>
                
                <div>
                  <Label htmlFor="products">{t.formProducts} *</Label>
                  <Textarea
                    id="products"
                    value={formData.products}
                    onChange={(e) => setFormData({ ...formData, products: e.target.value })}
                    required
                    rows={3}
                    data-testid="input-products"
                  />
                </div>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="quantity">{t.formQuantity}</Label>
                    <Input
                      id="quantity"
                      value={formData.estimatedQuantity}
                      onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                      data-testid="input-quantity"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="destination">{t.formDestination}</Label>
                    <Input
                      id="destination"
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      data-testid="input-destination"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="deliveryDate">{t.formDeliveryDate}</Label>
                  <Input
                    id="deliveryDate"
                    value={formData.preferredDeliveryDate}
                    onChange={(e) => setFormData({ ...formData, preferredDeliveryDate: e.target.value })}
                    data-testid="input-delivery-date"
                  />
                </div>
                
                <div>
                  <Label htmlFor="message">{t.formMessage}</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    data-testid="input-message"
                  />
                </div>
                
                <div className="flex items-start gap-3">
                  <Checkbox
                    id="consent"
                    checked={formData.consent}
                    onCheckedChange={(checked) => setFormData({ ...formData, consent: checked as boolean })}
                    data-testid="checkbox-consent"
                  />
                  <Label htmlFor="consent" className="text-sm leading-relaxed cursor-pointer">
                    {t.formConsent} *{' '}
                    <Link href={`/${locale}/privacy`} className="text-primary hover:underline">
                      Privacy
                    </Link>
                  </Label>
                </div>
                
                <Button
                  type="submit"
                  className="w-full"
                  disabled={submitRfq.isPending}
                  data-testid="button-submit-rfq"
                >
                  {submitRfq.isPending ? t.formSubmitting : t.formSubmit}
                </Button>
              </form>
            </div>
            
            {/* Contact Info */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-md border border-border">
                <h3 className="font-bold text-xl mb-6">{t.contactInfoHeading}</h3>
                
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <div className="text-sm">
                      <p>Herengracht 449A</p>
                      <p>1017 BR Amsterdam</p>
                      <p>The Netherlands</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-primary flex-shrink-0" />
                    <a href="tel:+31684132872" className="text-sm hover:text-primary transition-colors">
                      +31 6 84132872
                    </a>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-primary flex-shrink-0" />
                    <a href="mailto:ben@sonko.nl" className="text-sm hover:text-primary transition-colors">
                      ben@sonko.nl
                    </a>
                  </div>
                  
                  <div className="flex items-start gap-3 pt-4 border-t border-border">
                    <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                    <p className="text-sm font-medium">{t.contactAvailability}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

import { useState } from 'react';
import { useLocale } from '@/hooks/useLocale';
import { useTranslations } from '@/hooks/useTranslations';
import { SEO } from '@/components/seo/SEO';
import { trackEvent } from '@/lib/analytics';
import { useSubmitRfq } from '@workspace/api-client-react';
import { Link } from 'wouter';
import warehouseImg from '@assets/sonko_images/warehouse.jpg';
import { Phone, Mail, MapPin } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import { ContactItem } from '@/components/shared/ContactItem';

const fieldStyle: React.CSSProperties = {
  width: '100%',
  border: '1px solid #E5E5E5',
  borderRadius: '4px',
  padding: '14px',
  fontSize: '16px',
  lineHeight: '25.6px',
  color: '#111111',
  outline: 'none',
  background: '#fff',
  transition: 'border-color .15s ease',
  fontFamily: 'inherit',
  boxSizing: 'border-box',
};

const labelStyle: React.CSSProperties = {
  display: 'block',
  fontWeight: 500,
  fontSize: '14px',
  lineHeight: '22.4px',
  color: '#202124',
  marginBottom: '8px',
};

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} style={labelStyle}>
        {label}{required ? ' *' : ''}
      </label>
      {children}
    </div>
  );
}

export default function ContactNL() {
  const locale = useLocale();
  const t = useTranslations(locale);
  const submitRfq = useSubmitRfq();

  const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=Herengracht+449A+1017+BR+Amsterdam+The+Netherlands';
  const waUrl = `https://wa.me/31684132872?text=${encodeURIComponent(t.contactWhatsAppMsg)}`;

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

  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!formData.company || !formData.contactName || !formData.email || !formData.country || !formData.products || !formData.consent) {
      setError('Vul alle verplichte velden in.');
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
          setSent(true);
          // Fire all required conversion events
          trackEvent('request_quote_submit', { language: locale });
          trackEvent('contact_submit', { language: locale });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        },
        onError: () => {
          setError(t.formError);
        },
      }
    );
  };

  const inputFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = '#DE131E';
  };
  const inputBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = '#E5E5E5';
  };

  return (
    <>
      <SEO
        title="Offerte Aanvragen | A-merk Frisdrank Groothandel | SONKO"
        description="Vraag een offerte aan bij SONKO voor A-merk frisdranken, energiedranken en mineraalwater in pallets, vrachtwagens of containers."
        locale={locale}
      />

      <section style={{ padding: '80px 32px 96px' }}>
        <div
          style={{
            maxWidth: '1400px',
            margin: '0 auto',
            display: 'grid',
            gridTemplateColumns: 'minmax(0,1.25fr) minmax(0,.85fr)',
            gap: '64px',
            alignItems: 'start',
          }}
          className="contact-grid"
        >
          {/* Left column */}
          <div>
            <p style={{
              fontWeight: 500,
              fontSize: '15px',
              lineHeight: '19.5px',
              letterSpacing: '1.5px',
              textTransform: 'uppercase',
              color: '#DE131E',
              marginBottom: '20px',
            }}>
              CONTACT & OFFERTE
            </p>
            <h1 style={{
              fontWeight: 600,
              fontSize: 'clamp(36px,4.6vw,72px)',
              lineHeight: 1.03,
              letterSpacing: '-1.6px',
              color: '#111111',
              marginBottom: '24px',
            }}>
              {t.contactHeroHeading}
            </h1>
            <p style={{
              fontSize: '16px',
              lineHeight: '25.6px',
              color: '#202124',
              maxWidth: '56ch',
              marginBottom: '40px',
            }}>
              {t.contactIntro}
            </p>

            {/* Success panel */}
            {sent ? (
              <div
                aria-live="polite"
                style={{
                  border: '1px solid #E5E5E5',
                  borderTop: '3px solid #DE131E',
                  borderRadius: '8px',
                  padding: '48px',
                }}
                data-testid="form-success"
              >
                <h2 style={{
                  fontWeight: 600,
                  fontSize: '32px',
                  lineHeight: 1.15,
                  letterSpacing: '-.9px',
                  color: '#111111',
                  marginBottom: '16px',
                }}>
                  Bedankt voor uw aanvraag.
                </h2>
                <p style={{
                  fontSize: '16px',
                  lineHeight: '25.6px',
                  color: '#202124',
                  maxWidth: '56ch',
                  marginBottom: '32px',
                }}>
                  {t.formSuccess}
                </p>
                <button
                  onClick={() => setSent(false)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '16px 24px',
                    border: '1px solid #E5E5E5',
                    background: '#fff',
                    color: '#111111',
                    borderRadius: '4px',
                    fontWeight: 500,
                    fontSize: '14px',
                    letterSpacing: '.6px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    transition: 'border-color .15s ease',
                    fontFamily: 'inherit',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#111111'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = '#E5E5E5'; }}
                >
                  Nieuwe aanvraag
                </button>
              </div>
            ) : (
              /* RFQ Form */
              <form
                onSubmit={handleSubmit}
                style={{
                  border: '1px solid #E5E5E5',
                  borderRadius: '8px',
                  padding: '40px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                }}
                noValidate
              >
                {/* Row 1: Company + Contact */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '20px' }} className="contact-form-row">
                  <Field id="company" label={t.formCompany} required>
                    <input
                      id="company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      style={fieldStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                      placeholder=""
                      required
                      data-testid="input-company"
                    />
                  </Field>
                  <Field id="contactName" label={t.formContactName} required>
                    <input
                      id="contactName"
                      type="text"
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      style={fieldStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                      required
                      data-testid="input-contact-name"
                    />
                  </Field>
                </div>

                {/* Row 2: Email + Phone */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '20px' }} className="contact-form-row">
                  <Field id="email" label={t.formEmail} required>
                    <input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      style={fieldStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                      required
                      data-testid="input-email"
                    />
                  </Field>
                  <Field id="phone" label={t.formPhone}>
                    <input
                      id="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      style={fieldStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                      data-testid="input-phone"
                    />
                  </Field>
                </div>

                {/* Row 3: Country */}
                <Field id="country" label={t.formCountry} required>
                  <input
                    id="country"
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    style={fieldStyle}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                    required
                    data-testid="input-country"
                  />
                </Field>

                {/* Row 4: Products (textarea) */}
                <Field id="products" label={t.formProducts} required>
                  <textarea
                    id="products"
                    value={formData.products}
                    onChange={(e) => setFormData({ ...formData, products: e.target.value })}
                    rows={4}
                    style={{ ...fieldStyle, resize: 'vertical' }}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                    required
                    data-testid="input-products"
                  />
                </Field>

                {/* Row 5: Quantity + Destination */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: '20px' }} className="contact-form-row">
                  <Field id="estimatedQuantity" label={t.formQuantity}>
                    <input
                      id="estimatedQuantity"
                      type="text"
                      value={formData.estimatedQuantity}
                      onChange={(e) => setFormData({ ...formData, estimatedQuantity: e.target.value })}
                      style={fieldStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                      data-testid="input-quantity"
                    />
                  </Field>
                  <Field id="destination" label={t.formDestination}>
                    <input
                      id="destination"
                      type="text"
                      value={formData.destination}
                      onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                      style={fieldStyle}
                      onFocus={inputFocus}
                      onBlur={inputBlur}
                      data-testid="input-destination"
                    />
                  </Field>
                </div>

                {/* Row 6: Delivery Date */}
                <Field id="preferredDeliveryDate" label={t.formDeliveryDate}>
                  <input
                    id="preferredDeliveryDate"
                    type="date"
                    value={formData.preferredDeliveryDate}
                    onChange={(e) => setFormData({ ...formData, preferredDeliveryDate: e.target.value })}
                    style={{ ...fieldStyle, padding: '13px 14px' }}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                    data-testid="input-delivery-date"
                  />
                </Field>

                {/* Row 7: Message (textarea) */}
                <Field id="message" label={t.formMessage}>
                  <textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    rows={4}
                    style={{ ...fieldStyle, resize: 'vertical' }}
                    onFocus={inputFocus}
                    onBlur={inputBlur}
                    data-testid="input-message"
                  />
                </Field>

                {/* Checkbox row */}
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <input
                    id="consent"
                    type="checkbox"
                    checked={formData.consent}
                    onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
                    style={{
                      width: '18px',
                      height: '18px',
                      accentColor: '#DE131E',
                      marginTop: '2px',
                      flexShrink: 0,
                      cursor: 'pointer',
                    }}
                    data-testid="checkbox-consent"
                  />
                  <label
                    htmlFor="consent"
                    style={{ fontSize: '14px', lineHeight: '22.4px', color: '#202124', cursor: 'pointer' }}
                  >
                    {t.formConsent} *{' '}
                    <Link
                      href={`/${locale}/privacy`}
                      style={{ color: '#DE131E', textDecoration: 'underline' }}
                    >
                      Privacyverklaring
                    </Link>
                  </label>
                </div>

                {/* Error */}
                {error && (
                  <p style={{ fontSize: '14px', color: '#DE131E', margin: 0 }} data-testid="form-error">
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                  type="submit"
                  disabled={submitRfq.isPending}
                  style={{
                    alignSelf: 'flex-start',
                    display: 'inline-flex',
                    alignItems: 'center',
                    padding: '19px 32px',
                    background: '#DE131E',
                    color: '#fff',
                    borderRadius: '4px',
                    fontWeight: 500,
                    fontSize: '15px',
                    letterSpacing: '.8px',
                    textTransform: 'uppercase',
                    border: 'none',
                    cursor: submitRfq.isPending ? 'not-allowed' : 'pointer',
                    opacity: submitRfq.isPending ? 0.4 : 1,
                    transition: 'background .15s ease, transform .15s ease',
                    fontFamily: 'inherit',
                  }}
                  onMouseEnter={(e) => {
                    if (!submitRfq.isPending) {
                      (e.currentTarget as HTMLElement).style.background = '#B60F18';
                      (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.background = '#DE131E';
                    (e.currentTarget as HTMLElement).style.transform = 'translateY(0)';
                  }}
                  data-testid="button-submit-rfq"
                >
                  {submitRfq.isPending ? t.formSubmitting : t.formSubmit}
                </button>
              </form>
            )}
          </div>

          {/* Right aside */}
          <aside
            style={{ display: 'flex', flexDirection: 'column', gap: '20px', position: 'sticky', top: '120px' }}
            className="contact-aside"
          >
            {/* 1. Image box */}
            <div style={{
              aspectRatio: '16/10',
              borderRadius: '8px',
              overflow: 'hidden',
              background: '#F5F5F5',
            }}>
              <img
                src={warehouseImg}
                alt="SONKO warehouse"
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>

            {/* 2. Dark contact panel */}
            <div style={{
              background: '#111111',
              borderRadius: '8px',
              padding: '32px',
              color: '#fff',
            }}>
              <p style={{
                fontSize: '12.8px',
                fontWeight: 550,
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                color: '#DE131E',
                marginBottom: '20px',
              }}>
                DIRECTE CONTACTGEGEVENS
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                <ContactItem
                  icon={<Phone size={18} />}
                  primary="+31 6 84132872"
                  secondary={t.contactCallLabel}
                  href="tel:+31684132872"
                  ariaLabel={t.ariaPhone}
                  onClick={() => trackEvent('phone_click', { language: locale })}
                />
                <ContactItem
                  icon={<Mail size={18} />}
                  primary="info@sonko.nl"
                  secondary={t.contactEmailLabel}
                  href="mailto:info@sonko.nl"
                  ariaLabel={t.ariaEmail}
                  onClick={() => trackEvent('email_click', { language: locale })}
                />
                <ContactItem
                  icon={<FaWhatsapp size={18} />}
                  primary="+31 6 84132872"
                  secondary={t.contactWhatsAppLabel}
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel={t.ariaWhatsApp}
                  onClick={() => trackEvent('whatsapp_click', { language: locale })}
                />
                <ContactItem
                  icon={<MapPin size={18} />}
                  primary="Herengracht 449A, Amsterdam"
                  secondary={t.contactMapLabel}
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  ariaLabel={t.ariaMap}
                  onClick={() => trackEvent('map_click', { language: locale })}
                />
              </div>
            </div>

            {/* 3. Hours panel */}
            <div style={{
              border: '1px solid #E5E5E5',
              borderRadius: '8px',
              padding: '32px',
            }}>
              <p style={{
                fontSize: '12.8px',
                fontWeight: 550,
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                color: '#202124',
                marginBottom: '16px',
              }}>
                BEREIKBAARHEID
              </p>
              <p style={{ fontSize: '14px', lineHeight: '22.4px', color: '#202124', margin: 0 }}>
                Maandag – vrijdag: 08:00 – 18:00<br />
                Weekend &amp; feestdagen: Op aanvraag<br />
                24/7 bereikbaar voor urgente zaken
              </p>
            </div>

            {/* 4. Address panel */}
            <div style={{
              border: '1px solid #E5E5E5',
              borderRadius: '8px',
              padding: '32px',
            }}>
              <p style={{
                fontSize: '12.8px',
                fontWeight: 550,
                letterSpacing: '1.4px',
                textTransform: 'uppercase',
                color: '#202124',
                marginBottom: '16px',
              }}>
                ADRES
              </p>
              <p style={{ fontSize: '14px', lineHeight: '22.4px', color: '#202124', margin: 0 }}>
                Herengracht 449A<br />
                1017 BR Amsterdam<br />
                The Netherlands
              </p>
            </div>
          </aside>
        </div>
      </section>

      <style>{`
        @media (max-width: 1100px) {
          .contact-grid {
            grid-template-columns: 1fr !important;
          }
          .contact-aside {
            position: static !important;
          }
        }
        @media (max-width: 720px) {
          .contact-grid {
            padding: 56px 20px !important;
          }
          .contact-form-row {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </>
  );
}

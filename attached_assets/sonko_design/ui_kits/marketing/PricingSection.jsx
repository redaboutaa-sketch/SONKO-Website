// Webflow marketing — pricing tiers with monthly/annual toggle
function PricingSection() {
  const { Card, Button, Eyebrow, Badge } = window.WebflowDesignSystem_d1d7ab;
  const [annual, setAnnual] = React.useState(true);
  const tiers = [
    { name: 'Starter', m: 0, a: 0, blurb: 'For exploring Webflow.', feats: ['2 pages', 'Webflow.io domain', '50 CMS items'], cta: 'Start free', featured: false },
    { name: 'Basic', m: 23, a: 18, blurb: 'For a simple site.', feats: ['Custom domain', '150 pages', '0 CMS items', 'Form submissions'], cta: 'Choose Basic', featured: false },
    { name: 'CMS', m: 29, a: 23, blurb: 'For blogs & content sites.', feats: ['Everything in Basic', '2,000 CMS items', 'Site search', '3 content editors'], cta: 'Choose CMS', featured: true },
    { name: 'Business', m: 49, a: 39, blurb: 'For high-traffic sites.', feats: ['Everything in CMS', '10,000 CMS items', 'Uptime SLA', '10 content editors'], cta: 'Choose Business', featured: false },
  ];

  return (
    <section style={{ padding: '72px var(--wf-space-3xl)', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ textAlign: 'center' }}>
        <Eyebrow color="var(--wf-accent-blue-deep)">Pricing</Eyebrow>
        <h2 style={{ font: 'var(--wf-display-lg)', color: 'var(--wf-ink)', margin: '12px 0 0' }}>Plans for every stage</h2>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 'var(--wf-space-2xl)' }}>
        <div style={{ display: 'inline-flex', border: '1px solid var(--wf-hairline)', borderRadius: 'var(--wf-radius-sm)', padding: 3, background: 'var(--wf-canvas)' }}>
          {[['Monthly', false], ['Annual', true]].map(([label, val]) => (
            <button key={label} onClick={() => setAnnual(val)} style={{
              font: 'var(--wf-body-sm-strong)', fontFamily: 'var(--wf-font-sans)', cursor: 'pointer',
              padding: '8px 18px', borderRadius: 'var(--wf-radius-xs)', border: 'none',
              background: annual === val ? 'var(--wf-primary)' : 'transparent',
              color: annual === val ? 'var(--wf-on-primary)' : 'var(--wf-ink)',
              transition: 'background .15s ease, color .15s ease',
            }}>{label}</button>
          ))}
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--wf-space-lg)', marginTop: 'var(--wf-space-3xl)', alignItems: 'start' }}>
        {tiers.map((t) => (
          <Card key={t.name} elevated={t.featured} strong={t.featured} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-lg)', minHeight: 380, position: 'relative' }}>
            {t.featured && <div style={{ position: 'absolute', top: 16, right: 16 }}><Badge tone="info">Most popular</Badge></div>}
            <div>
              <div style={{ font: 'var(--wf-display-xs)', color: 'var(--wf-ink)' }}>{t.name}</div>
              <div style={{ font: 'var(--wf-body-sm)', color: 'var(--wf-mute)', marginTop: 4 }}>{t.blurb}</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ font: 'var(--wf-display-md)', color: 'var(--wf-ink)' }}>${annual ? t.a : t.m}</span>
              <span style={{ font: 'var(--wf-body-sm)', color: 'var(--wf-mute)' }}>/mo</span>
            </div>
            <Button variant={t.featured ? 'primary' : 'secondary'} style={{ width: '100%' }}>{t.cta}</Button>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--wf-space-sm)', marginTop: 'var(--wf-space-xs)' }}>
              {t.feats.map((f) => (
                <div key={f} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', font: 'var(--wf-body-sm)', color: 'var(--wf-body)' }}>
                  <span style={{ color: 'var(--wf-accent-green)', fontWeight: 600 }}>✓</span>{f}
                </div>
              ))}
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
window.PricingSection = PricingSection;

// Webflow marketing — CTA band + footer
function Footer() {
  const { Button, Eyebrow } = window.WebflowDesignSystem_d1d7ab;
  const cols = {
    Platform: ['Designer', 'CMS', 'Interactions', 'Hosting', 'Ecommerce'],
    Solutions: ['Marketing', 'Agencies', 'Enterprise', 'Startups'],
    Resources: ['Help center', 'Blog', 'Webflow University', 'Templates'],
    Company: ['About', 'Careers', 'Customers', 'Contact'],
  };
  return (
    <>
      {/* CTA band — polarity-flipped near-black */}
      <section style={{ background: 'var(--wf-primary)', color: 'var(--wf-on-primary)', padding: '80px var(--wf-space-3xl)' }}>
        <div style={{ maxWidth: 760, margin: '0 auto', textAlign: 'center' }}>
          <h2 style={{ font: 'var(--wf-display-xl)', margin: 0, textWrap: 'balance' }}>Start building today</h2>
          <p style={{ font: 'var(--wf-body-md)', letterSpacing: 'var(--wf-tracking-body-md)', color: 'rgba(255,255,255,0.7)', marginTop: 16 }}>
            Create your first project free. No credit card required.
          </p>
          <div style={{ display: 'flex', gap: 'var(--wf-space-md)', justifyContent: 'center', marginTop: 28 }}>
            <Button variant="secondary">Get started — it's free</Button>
          </div>
        </div>
      </section>

      <footer style={{ background: 'var(--wf-canvas)', borderTop: '1px solid var(--wf-hairline)', padding: '56px var(--wf-space-3xl) 40px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: '1.4fr repeat(4, 1fr)', gap: 'var(--wf-space-3xl)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ width: 28, height: 28, borderRadius: 'var(--wf-radius-sm)', background: 'var(--wf-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 16 }}>W</span>
              <span style={{ fontWeight: 600, fontSize: 20, letterSpacing: '-0.4px', color: 'var(--wf-ink)' }}>Webflow</span>
            </div>
            <p style={{ font: 'var(--wf-body-sm)', color: 'var(--wf-body-mid)', marginTop: 16, maxWidth: 220 }}>
              The visual web development platform.
            </p>
          </div>
          {Object.entries(cols).map(([head, items]) => (
            <div key={head} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <Eyebrow size="sm" color="var(--wf-mute)">{head}</Eyebrow>
              {items.map((it) => (
                <a key={it} href="#" style={{ font: 'var(--wf-body-sm)', fontFamily: 'var(--wf-font-sans)', color: 'var(--wf-body-mid)', textDecoration: 'none' }}>{it}</a>
              ))}
            </div>
          ))}
        </div>
        <div style={{ maxWidth: 1200, margin: '40px auto 0', paddingTop: 20, borderTop: '1px solid var(--wf-hairline)', display: 'flex', justifyContent: 'space-between', font: 'var(--wf-body-sm)', color: 'var(--wf-mute)' }}>
          <span>© 2026 Webflow, Inc.</span>
          <span style={{ display: 'flex', gap: 20 }}>
            <a href="#" style={{ color: 'var(--wf-mute)', textDecoration: 'none' }}>Privacy</a>
            <a href="#" style={{ color: 'var(--wf-mute)', textDecoration: 'none' }}>Terms</a>
          </span>
        </div>
      </footer>
    </>
  );
}
window.Footer = Footer;

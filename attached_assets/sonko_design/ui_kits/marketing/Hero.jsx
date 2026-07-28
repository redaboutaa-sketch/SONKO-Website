// Webflow marketing — hero band with a faux Designer canvas panel
function Hero() {
  const { Button, Eyebrow, Badge } = window.WebflowDesignSystem_d1d7ab;
  return (
    <section style={{ padding: '72px var(--wf-space-3xl) 56px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--wf-space-2xl)' }}>
        <Badge tone="info" soft>New · AI site builder is here</Badge>
      </div>
      <h1 style={{
        font: 'var(--wf-display-xxl)', letterSpacing: 'var(--wf-tracking-display-xxl)',
        color: 'var(--wf-ink)', textAlign: 'center', margin: '0 auto', maxWidth: 900, textWrap: 'balance',
      }}>
        The site you want, without the dev wait
      </h1>
      <p style={{
        font: 'var(--wf-body-lg)', letterSpacing: 'var(--wf-tracking-body-lg)',
        color: 'var(--wf-body)', textAlign: 'center', maxWidth: 620, margin: '24px auto 0', textWrap: 'pretty',
      }}>
        Design, build, and launch responsive websites visually — with clean, production-ready code.
      </p>
      <div style={{ display: 'flex', gap: 'var(--wf-space-md)', justifyContent: 'center', marginTop: 'var(--wf-space-3xl)' }}>
        <Button variant="primary">Start building — it's free</Button>
        <Button variant="secondary">Watch the demo</Button>
      </div>

      {/* Faux Designer canvas */}
      <div style={{ marginTop: 56, borderRadius: 'var(--wf-radius-md)', border: '1px solid var(--wf-hairline)', overflow: 'hidden', boxShadow: 'var(--wf-shadow-layered-strong)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', borderBottom: '1px solid var(--wf-hairline)', background: '#fafafa' }}>
          <span style={{ display: 'flex', gap: 6 }}>
            <i style={dot('#ff5f57')} /><i style={dot('#febc2e')} /><i style={dot('#28c840')} />
          </span>
          <span style={{ font: 'var(--wf-caption-mono)', color: 'var(--wf-mute)', marginLeft: 8 }}>webflow.com/designer</span>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '52px 1fr 240px', height: 320, background: '#fff' }}>
          <div style={{ borderRight: '1px solid var(--wf-hairline)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, paddingTop: 16 }}>
            {['#080808', '#7a3dff', '#3b89ff', '#ff6b00', '#00d722'].map((c, i) => (
              <span key={i} style={{ width: 24, height: 24, borderRadius: 6, background: i === 0 ? 'var(--wf-primary)' : '#f0f0f0', border: i === 0 ? 'none' : '1px solid var(--wf-hairline)' }} />
            ))}
          </div>
          <div style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 16, alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ width: '70%', height: 14, borderRadius: 4, background: '#ececec' }} />
            <div style={{ width: '54%', height: 40, borderRadius: 8, background: 'var(--wf-accent-purple)' }} />
            <div style={{ width: '40%', height: 12, borderRadius: 4, background: '#f0f0f0' }} />
            <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
              <span style={{ width: 96, height: 36, borderRadius: 4, background: 'var(--wf-primary)' }} />
              <span style={{ width: 96, height: 36, borderRadius: 4, background: '#fff', border: '1px solid var(--wf-hairline)' }} />
            </div>
          </div>
          <div style={{ borderLeft: '1px solid var(--wf-hairline)', padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <span style={{ font: 'var(--wf-eyebrow-sm)', letterSpacing: 'var(--wf-tracking-eyebrow-sm)', textTransform: 'uppercase', color: 'var(--wf-mute)' }}>Style</span>
            {['Layout', 'Spacing', 'Typography', 'Background'].map((s) => (
              <div key={s} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ font: 'var(--wf-body-sm)', color: 'var(--wf-body-mid)' }}>{s}</span>
                <span style={{ width: 56, height: 22, borderRadius: 4, border: '1px solid var(--wf-hairline)', background: '#fafafa' }} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function dot(c) { return { width: 11, height: 11, borderRadius: '50%', background: c, display: 'inline-block' }; }
window.Hero = Hero;

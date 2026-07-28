// Webflow marketing — top navigation bar
function NavBar() {
  const { Button } = window.WebflowDesignSystem_d1d7ab;
  const links = ['Platform', 'Solutions', 'Resources', 'Enterprise', 'Pricing'];
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 20,
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: 'var(--wf-space-lg) var(--wf-space-3xl)',
      background: 'var(--wf-canvas)', borderBottom: '1px solid var(--wf-hairline)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--wf-space-3xl)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ width: 30, height: 30, borderRadius: 'var(--wf-radius-sm)', background: 'var(--wf-primary)', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 600, fontSize: 18 }}>W</span>
          <span style={{ fontWeight: 600, fontSize: 22, letterSpacing: '-0.4px', color: 'var(--wf-ink)' }}>Webflow</span>
        </div>
        <nav style={{ display: 'flex', gap: 'var(--wf-space-2xl)' }}>
          {links.map((l) => (
            <a key={l} href="#" style={{ font: 'var(--wf-body-sm-strong)', fontFamily: 'var(--wf-font-sans)', color: 'var(--wf-ink)', textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 4 }}>
              {l}
              {(l === 'Platform' || l === 'Solutions' || l === 'Resources') && <span style={{ fontSize: 10, color: 'var(--wf-mute)' }}>▾</span>}
            </a>
          ))}
        </nav>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--wf-space-lg)' }}>
        <a href="#" style={{ font: 'var(--wf-body-sm-strong)', fontFamily: 'var(--wf-font-sans)', color: 'var(--wf-ink)', textDecoration: 'none' }}>Log in</a>
        <Button variant="secondary" size="sm">Contact sales</Button>
        <Button variant="primary" size="sm">Get started — it's free</Button>
      </div>
    </header>
  );
}
window.NavBar = NavBar;

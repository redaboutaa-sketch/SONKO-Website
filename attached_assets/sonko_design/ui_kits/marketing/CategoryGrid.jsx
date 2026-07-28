// Webflow marketing — chromatic product category grid (interactive select)
function CategoryGrid() {
  const { CategoryCard, Eyebrow } = window.WebflowDesignSystem_d1d7ab;
  const cats = [
    { color: 'purple', eyebrow: 'Design', title: 'Build visually', body: 'Design production-ready sites in a true visual canvas — no templates required.', span: 2 },
    { color: 'blue', eyebrow: 'Optimize', title: 'SEO & analytics', body: 'Built-in controls and insights.' },
    { color: 'pink', eyebrow: 'Interactions', title: 'Animate without code', body: 'Timeline-based motion, visually.' },
    { color: 'orange', eyebrow: 'Hosting', title: 'Ship to the edge', body: 'Fast, secure, scalable hosting.' },
    { color: 'green', eyebrow: 'Ecommerce', title: 'Sell anything', body: 'A full store, fully customizable.' },
  ];
  const [active, setActive] = React.useState('purple');

  return (
    <section style={{ padding: '72px var(--wf-space-3xl)', maxWidth: 1200, margin: '0 auto' }}>
      <Eyebrow color="var(--wf-accent-purple)">One platform</Eyebrow>
      <h2 style={{ font: 'var(--wf-display-lg)', color: 'var(--wf-ink)', margin: '12px 0 0', maxWidth: 640, textWrap: 'balance' }}>
        Everything you need to build for the web
      </h2>
      <div style={{
        display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 'var(--wf-space-lg)',
        marginTop: 'var(--wf-space-3xl)', gridAutoRows: 'minmax(200px, auto)',
      }}>
        {cats.map((c) => (
          <button
            key={c.color}
            onClick={() => setActive(c.color)}
            style={{
              gridColumn: c.span === 2 ? 'span 2' : 'span 1',
              padding: 0, border: 'none', background: 'none', cursor: 'pointer', textAlign: 'left',
              outline: active === c.color ? '3px solid var(--wf-primary)' : '3px solid transparent',
              outlineOffset: 3, borderRadius: 'var(--wf-radius-md)',
              transition: 'outline-color .15s ease, transform .1s ease',
              transform: active === c.color ? 'translateY(-2px)' : 'none',
            }}
          >
            <CategoryCard color={c.color} eyebrow={c.eyebrow} title={c.title} style={{ height: '100%' }}>
              {c.body}
            </CategoryCard>
          </button>
        ))}
      </div>
    </section>
  );
}
window.CategoryGrid = CategoryGrid;

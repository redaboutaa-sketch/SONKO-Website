// templates/marketing-homepage/ds-base.js
// Loads the Webflow Design System (global CSS + compiled component bundle)
// for this template. One file, one line to edit (`base`) if relocated.
(() => {
  const base = '_ds/webflow-design-system-d1d7ab5c-f18a-450e-8ced-5c9aee0ef16f';
  for (const p of ['styles.css']) {
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = base + '/' + p;
    document.head.appendChild(l);
  }
  const s = document.createElement('script');
  s.src = base + '/_ds_bundle.js';
  s.onerror = () => console.error('ds-base.js: failed to load ' + s.src + ' — if this is a consuming project, point the base line at the bound _ds/<folder> tree relative to this page (e.g. _ds/<folder> at the root, ../_ds/<folder> one level down); in a fresh design system this just means the bundle is not compiled yet');
  document.head.appendChild(s);
})();

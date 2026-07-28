/* @ds-bundle: {"format":3,"namespace":"WebflowDesignSystem_d1d7ab","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Eyebrow","sourcePath":"components/core/Eyebrow.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"CategoryCard","sourcePath":"components/marketing/CategoryCard.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"d8842d0f98da","components/core/Button.jsx":"3a757b094358","components/core/Card.jsx":"c324fd7537b2","components/core/Eyebrow.jsx":"67a6b870b1f3","components/core/IconButton.jsx":"ec7c09b4774c","components/core/Input.jsx":"91cddab35ae2","components/marketing/CategoryCard.jsx":"e53929ae3f22","ui_kits/marketing/CategoryGrid.jsx":"22c82cca781c","ui_kits/marketing/Footer.jsx":"dabfa5448c45","ui_kits/marketing/Hero.jsx":"301e1dc10edb","ui_kits/marketing/NavBar.jsx":"208e319df8f0","ui_kits/marketing/PricingSection.jsx":"b6e0e15c14cd"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.WebflowDesignSystem_d1d7ab = window.WebflowDesignSystem_d1d7ab || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Webflow Badge — small status / info label set in the brand's signature
 * 550-weight caption. Filled or soft (outline-feel) tones.
 */
function Badge({
  tone = 'info',
  soft = false,
  children,
  style = {},
  ...rest
}) {
  const tones = {
    info: 'var(--wf-accent-blue-info)',
    success: 'var(--wf-accent-green)',
    warning: 'var(--wf-accent-yellow)',
    error: 'var(--wf-accent-red)',
    neutral: 'var(--wf-ink)'
  };
  const c = tones[tone];

  // success/warning are light enough that filled needs ink text
  const filledFg = tone === 'success' || tone === 'warning' ? 'var(--wf-ink)' : 'var(--wf-on-primary)';
  const filled = {
    backgroundColor: c,
    color: filledFg,
    border: `1px solid ${c}`
  };
  const softStyle = {
    backgroundColor: 'var(--wf-canvas)',
    color: c,
    border: `1px solid var(--wf-hairline)`
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 'var(--wf-space-xs)',
      font: 'var(--wf-caption)',
      fontFamily: 'var(--wf-font-sans)',
      borderRadius: 'var(--wf-radius-sm)',
      padding: 'var(--wf-space-xs) var(--wf-space-sm)',
      ...(soft ? softStyle : filled),
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Webflow Button — the brand's two-color conversion hierarchy.
 * Primary is near-black ink; secondary is white-on-hairline; text-arrow
 * is an underlined link with a trailing arrow. Tight 4px radius, never a pill.
 */
function Button({
  variant = 'primary',
  size = 'md',
  disabled = false,
  iconLeft = null,
  iconRight = null,
  children,
  style = {},
  ...rest
}) {
  const base = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 'var(--wf-space-sm)',
    font: 'var(--wf-button)',
    letterSpacing: 'var(--wf-tracking-button)',
    fontFamily: 'var(--wf-font-sans)',
    fontFeatureSettings: 'var(--wf-font-features)',
    border: '1px solid transparent',
    borderRadius: 'var(--wf-radius-sm)',
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.4 : 1,
    transition: 'background-color .15s ease, border-color .15s ease, opacity .15s ease, transform .05s ease',
    textDecoration: 'none',
    whiteSpace: 'nowrap',
    boxSizing: 'border-box'
  };
  const sizes = {
    sm: {
      padding: 'var(--wf-space-sm) var(--wf-space-lg)',
      fontSize: '14px'
    },
    md: {
      padding: 'var(--wf-space-md) var(--wf-space-xl)'
    },
    lg: {
      padding: 'var(--wf-space-lg) var(--wf-space-2xl)'
    }
  };
  const variants = {
    primary: {
      backgroundColor: 'var(--wf-primary)',
      color: 'var(--wf-on-primary)'
    },
    secondary: {
      backgroundColor: 'var(--wf-canvas)',
      color: 'var(--wf-ink)',
      borderColor: 'var(--wf-hairline)'
    },
    'text-arrow': {
      backgroundColor: 'transparent',
      color: 'var(--wf-ink)',
      padding: 'var(--wf-space-xl) 0',
      textDecoration: 'underline',
      textUnderlineOffset: '4px',
      textDecorationThickness: '1px'
    }
  };
  const isText = variant === 'text-arrow';
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    disabled: disabled,
    style: {
      ...base,
      ...(isText ? {} : sizes[size]),
      ...variants[variant],
      ...style
    }
  }, rest), iconLeft, /*#__PURE__*/React.createElement("span", null, children), iconRight ?? (isText ? /*#__PURE__*/React.createElement("span", {
    "aria-hidden": "true"
  }, "\u2192") : null));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Webflow Card — the feature / pricing surface. Hairline by default,
 * polarity-flipped (near-black) with tone="dark", and liftable with
 * the brand's layered multi-stop drop-shadow via elevated.
 */
function Card({
  tone = 'light',
  elevated = false,
  strong = false,
  children,
  style = {},
  ...rest
}) {
  const dark = tone === 'dark';
  const shadow = strong ? 'var(--wf-shadow-layered-strong)' : 'var(--wf-shadow-layered)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      backgroundColor: dark ? 'var(--wf-primary)' : 'var(--wf-canvas)',
      color: dark ? 'var(--wf-on-primary)' : 'var(--wf-ink)',
      border: dark ? '1px solid var(--wf-primary)' : '1px solid var(--wf-hairline)',
      borderRadius: 'var(--wf-radius-md)',
      padding: 'var(--wf-pad-card)',
      boxShadow: elevated ? shadow : 'none',
      boxSizing: 'border-box',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Eyebrow.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Webflow Eyebrow — the brand's signature uppercase section label.
 * 15px / weight 500 / 1.5px positive tracking. Marks every section header.
 */
function Eyebrow({
  size = 'md',
  as = 'span',
  color,
  children,
  style = {},
  ...rest
}) {
  const Tag = as;
  const scale = size === 'sm' ? {
    font: 'var(--wf-eyebrow-sm)',
    letterSpacing: 'var(--wf-tracking-eyebrow-sm)'
  } : {
    font: 'var(--wf-eyebrow)',
    letterSpacing: 'var(--wf-tracking-eyebrow)'
  };
  return /*#__PURE__*/React.createElement(Tag, _extends({
    style: {
      ...scale,
      fontFamily: 'var(--wf-font-sans)',
      textTransform: 'uppercase',
      color: color || 'var(--wf-ink)',
      display: 'inline-block',
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Eyebrow });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Eyebrow.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Webflow IconButton — the circular icon control used for carousel
 * arrows and toolbar actions. Pill radius is reserved for exactly this.
 */
function IconButton({
  size = 'md',
  variant = 'outline',
  disabled = false,
  'aria-label': ariaLabel,
  children,
  style = {},
  ...rest
}) {
  const dims = {
    sm: 32,
    md: 40,
    lg: 48
  }[size];
  const variants = {
    outline: {
      backgroundColor: 'var(--wf-canvas)',
      color: 'var(--wf-ink)',
      border: '1px solid var(--wf-hairline)'
    },
    solid: {
      backgroundColor: 'var(--wf-primary)',
      color: 'var(--wf-on-primary)',
      border: '1px solid var(--wf-primary)'
    },
    ghost: {
      backgroundColor: 'transparent',
      color: 'var(--wf-ink)',
      border: '1px solid transparent'
    }
  };
  return /*#__PURE__*/React.createElement("button", _extends({
    type: "button",
    "aria-label": ariaLabel,
    disabled: disabled,
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: dims,
      height: dims,
      borderRadius: 'var(--wf-radius-full)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      transition: 'background-color .15s ease, border-color .15s ease',
      ...variants[variant],
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Webflow Input — the canonical text field. Canvas surface, 1px hairline
 * border, 4px radius. Pairs with an uppercase-ish label and optional hint.
 */
function Input({
  label,
  hint,
  error,
  id,
  type = 'text',
  style = {},
  ...rest
}) {
  const inputId = id || (label ? `inp-${label.replace(/\s+/g, '-').toLowerCase()}` : undefined);
  const borderColor = error ? 'var(--wf-accent-red)' : 'var(--wf-hairline)';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--wf-space-sm)'
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      font: 'var(--wf-body-sm-strong)',
      fontFamily: 'var(--wf-font-sans)',
      color: 'var(--wf-ink)'
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    style: {
      font: 'var(--wf-body-md)',
      fontFamily: 'var(--wf-font-sans)',
      fontFeatureSettings: 'var(--wf-font-features)',
      letterSpacing: 'var(--wf-tracking-body-md)',
      color: 'var(--wf-ink)',
      backgroundColor: 'var(--wf-canvas)',
      border: `1px solid ${borderColor}`,
      borderRadius: 'var(--wf-radius-sm)',
      padding: 'var(--wf-pad-input)',
      outline: 'none',
      boxSizing: 'border-box',
      width: '100%',
      transition: 'border-color .15s ease',
      ...style
    },
    onFocus: e => {
      if (!error) e.target.style.borderColor = 'var(--wf-primary)';
    },
    onBlur: e => {
      e.target.style.borderColor = borderColor;
    }
  }, rest)), (hint || error) && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--wf-body-sm)',
      fontFamily: 'var(--wf-font-sans)',
      color: error ? 'var(--wf-accent-red)' : 'var(--wf-mute)'
    }
  }, error || hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/marketing/CategoryCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Webflow CategoryCard — the brand's signature full-saturation product
 * surface. Five chromatic fills mapped to product categories. Green uses
 * ink text for legibility; the rest use white.
 */
function CategoryCard({
  color = 'purple',
  eyebrow,
  title,
  children,
  style = {},
  ...rest
}) {
  const fills = {
    purple: 'var(--wf-accent-purple)',
    pink: 'var(--wf-accent-pink)',
    blue: 'var(--wf-accent-blue)',
    orange: 'var(--wf-accent-orange)',
    green: 'var(--wf-accent-green)'
  };
  const fg = color === 'green' ? 'var(--wf-primary)' : 'var(--wf-on-primary)';
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      backgroundColor: fills[color],
      color: fg,
      borderRadius: 'var(--wf-radius-md)',
      padding: 'var(--wf-pad-card)',
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--wf-space-md)',
      boxSizing: 'border-box',
      ...style
    }
  }, rest), eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--wf-eyebrow)',
      fontFamily: 'var(--wf-font-sans)',
      letterSpacing: 'var(--wf-tracking-eyebrow)',
      textTransform: 'uppercase',
      opacity: 0.85
    }
  }, eyebrow), title && /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--wf-display-md)',
      fontFamily: 'var(--wf-font-sans)'
    }
  }, title), children && /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--wf-body-md)',
      fontFamily: 'var(--wf-font-sans)',
      letterSpacing: 'var(--wf-tracking-body-md)'
    }
  }, children));
}
Object.assign(__ds_scope, { CategoryCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/CategoryCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/CategoryGrid.jsx
try { (() => {
// Webflow marketing — chromatic product category grid (interactive select)
function CategoryGrid() {
  const {
    CategoryCard,
    Eyebrow
  } = window.WebflowDesignSystem_d1d7ab;
  const cats = [{
    color: 'purple',
    eyebrow: 'Design',
    title: 'Build visually',
    body: 'Design production-ready sites in a true visual canvas — no templates required.',
    span: 2
  }, {
    color: 'blue',
    eyebrow: 'Optimize',
    title: 'SEO & analytics',
    body: 'Built-in controls and insights.'
  }, {
    color: 'pink',
    eyebrow: 'Interactions',
    title: 'Animate without code',
    body: 'Timeline-based motion, visually.'
  }, {
    color: 'orange',
    eyebrow: 'Hosting',
    title: 'Ship to the edge',
    body: 'Fast, secure, scalable hosting.'
  }, {
    color: 'green',
    eyebrow: 'Ecommerce',
    title: 'Sell anything',
    body: 'A full store, fully customizable.'
  }];
  const [active, setActive] = React.useState('purple');
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px var(--wf-space-3xl)',
      maxWidth: 1200,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--wf-accent-purple)"
  }, "One platform"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--wf-display-lg)',
      color: 'var(--wf-ink)',
      margin: '12px 0 0',
      maxWidth: 640,
      textWrap: 'balance'
    }
  }, "Everything you need to build for the web"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3, 1fr)',
      gap: 'var(--wf-space-lg)',
      marginTop: 'var(--wf-space-3xl)',
      gridAutoRows: 'minmax(200px, auto)'
    }
  }, cats.map(c => /*#__PURE__*/React.createElement("button", {
    key: c.color,
    onClick: () => setActive(c.color),
    style: {
      gridColumn: c.span === 2 ? 'span 2' : 'span 1',
      padding: 0,
      border: 'none',
      background: 'none',
      cursor: 'pointer',
      textAlign: 'left',
      outline: active === c.color ? '3px solid var(--wf-primary)' : '3px solid transparent',
      outlineOffset: 3,
      borderRadius: 'var(--wf-radius-md)',
      transition: 'outline-color .15s ease, transform .1s ease',
      transform: active === c.color ? 'translateY(-2px)' : 'none'
    }
  }, /*#__PURE__*/React.createElement(CategoryCard, {
    color: c.color,
    eyebrow: c.eyebrow,
    title: c.title,
    style: {
      height: '100%'
    }
  }, c.body)))));
}
window.CategoryGrid = CategoryGrid;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/CategoryGrid.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Footer.jsx
try { (() => {
// Webflow marketing — CTA band + footer
function Footer() {
  const {
    Button,
    Eyebrow
  } = window.WebflowDesignSystem_d1d7ab;
  const cols = {
    Platform: ['Designer', 'CMS', 'Interactions', 'Hosting', 'Ecommerce'],
    Solutions: ['Marketing', 'Agencies', 'Enterprise', 'Startups'],
    Resources: ['Help center', 'Blog', 'Webflow University', 'Templates'],
    Company: ['About', 'Careers', 'Customers', 'Contact']
  };
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    style: {
      background: 'var(--wf-primary)',
      color: 'var(--wf-on-primary)',
      padding: '80px var(--wf-space-3xl)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 760,
      margin: '0 auto',
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--wf-display-xl)',
      margin: 0,
      textWrap: 'balance'
    }
  }, "Start building today"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--wf-body-md)',
      letterSpacing: 'var(--wf-tracking-body-md)',
      color: 'rgba(255,255,255,0.7)',
      marginTop: 16
    }
  }, "Create your first project free. No credit card required."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--wf-space-md)',
      justifyContent: 'center',
      marginTop: 28
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Get started \u2014 it's free")))), /*#__PURE__*/React.createElement("footer", {
    style: {
      background: 'var(--wf-canvas)',
      borderTop: '1px solid var(--wf-hairline)',
      padding: '56px var(--wf-space-3xl) 40px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '0 auto',
      display: 'grid',
      gridTemplateColumns: '1.4fr repeat(4, 1fr)',
      gap: 'var(--wf-space-3xl)'
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 28,
      height: 28,
      borderRadius: 'var(--wf-radius-sm)',
      background: 'var(--wf-primary)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 600,
      fontSize: 16
    }
  }, "W"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 20,
      letterSpacing: '-0.4px',
      color: 'var(--wf-ink)'
    }
  }, "Webflow")), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--wf-body-sm)',
      color: 'var(--wf-body-mid)',
      marginTop: 16,
      maxWidth: 220
    }
  }, "The visual web development platform.")), Object.entries(cols).map(([head, items]) => /*#__PURE__*/React.createElement("div", {
    key: head,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    size: "sm",
    color: "var(--wf-mute)"
  }, head), items.map(it => /*#__PURE__*/React.createElement("a", {
    key: it,
    href: "#",
    style: {
      font: 'var(--wf-body-sm)',
      fontFamily: 'var(--wf-font-sans)',
      color: 'var(--wf-body-mid)',
      textDecoration: 'none'
    }
  }, it))))), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1200,
      margin: '40px auto 0',
      paddingTop: 20,
      borderTop: '1px solid var(--wf-hairline)',
      display: 'flex',
      justifyContent: 'space-between',
      font: 'var(--wf-body-sm)',
      color: 'var(--wf-mute)'
    }
  }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Webflow, Inc."), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--wf-mute)',
      textDecoration: 'none'
    }
  }, "Privacy"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      color: 'var(--wf-mute)',
      textDecoration: 'none'
    }
  }, "Terms")))));
}
window.Footer = Footer;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Footer.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/Hero.jsx
try { (() => {
// Webflow marketing — hero band with a faux Designer canvas panel
function Hero() {
  const {
    Button,
    Eyebrow,
    Badge
  } = window.WebflowDesignSystem_d1d7ab;
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px var(--wf-space-3xl) 56px',
      maxWidth: 1200,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginBottom: 'var(--wf-space-2xl)'
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "info",
    soft: true
  }, "New \xB7 AI site builder is here")), /*#__PURE__*/React.createElement("h1", {
    style: {
      font: 'var(--wf-display-xxl)',
      letterSpacing: 'var(--wf-tracking-display-xxl)',
      color: 'var(--wf-ink)',
      textAlign: 'center',
      margin: '0 auto',
      maxWidth: 900,
      textWrap: 'balance'
    }
  }, "The site you want, without the dev wait"), /*#__PURE__*/React.createElement("p", {
    style: {
      font: 'var(--wf-body-lg)',
      letterSpacing: 'var(--wf-tracking-body-lg)',
      color: 'var(--wf-body)',
      textAlign: 'center',
      maxWidth: 620,
      margin: '24px auto 0',
      textWrap: 'pretty'
    }
  }, "Design, build, and launch responsive websites visually \u2014 with clean, production-ready code."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 'var(--wf-space-md)',
      justifyContent: 'center',
      marginTop: 'var(--wf-space-3xl)'
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary"
  }, "Start building \u2014 it's free"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary"
  }, "Watch the demo")), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 56,
      borderRadius: 'var(--wf-radius-md)',
      border: '1px solid var(--wf-hairline)',
      overflow: 'hidden',
      boxShadow: 'var(--wf-shadow-layered-strong)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '10px 14px',
      borderBottom: '1px solid var(--wf-hairline)',
      background: '#fafafa'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("i", {
    style: dot('#ff5f57')
  }), /*#__PURE__*/React.createElement("i", {
    style: dot('#febc2e')
  }), /*#__PURE__*/React.createElement("i", {
    style: dot('#28c840')
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--wf-caption-mono)',
      color: 'var(--wf-mute)',
      marginLeft: 8
    }
  }, "webflow.com/designer")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: '52px 1fr 240px',
      height: 320,
      background: '#fff'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      borderRight: '1px solid var(--wf-hairline)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: 14,
      paddingTop: 16
    }
  }, ['#080808', '#7a3dff', '#3b89ff', '#ff6b00', '#00d722'].map((c, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      width: 24,
      height: 24,
      borderRadius: 6,
      background: i === 0 ? 'var(--wf-primary)' : '#f0f0f0',
      border: i === 0 ? 'none' : '1px solid var(--wf-hairline)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: 28,
      display: 'flex',
      flexDirection: 'column',
      gap: 16,
      alignItems: 'center',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: '70%',
      height: 14,
      borderRadius: 4,
      background: '#ececec'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '54%',
      height: 40,
      borderRadius: 8,
      background: 'var(--wf-accent-purple)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      width: '40%',
      height: 12,
      borderRadius: 4,
      background: '#f0f0f0'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 10,
      marginTop: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 96,
      height: 36,
      borderRadius: 4,
      background: 'var(--wf-primary)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 96,
      height: 36,
      borderRadius: 4,
      background: '#fff',
      border: '1px solid var(--wf-hairline)'
    }
  }))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderLeft: '1px solid var(--wf-hairline)',
      padding: 16,
      display: 'flex',
      flexDirection: 'column',
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--wf-eyebrow-sm)',
      letterSpacing: 'var(--wf-tracking-eyebrow-sm)',
      textTransform: 'uppercase',
      color: 'var(--wf-mute)'
    }
  }, "Style"), ['Layout', 'Spacing', 'Typography', 'Background'].map(s => /*#__PURE__*/React.createElement("div", {
    key: s,
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--wf-body-sm)',
      color: 'var(--wf-body-mid)'
    }
  }, s), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 56,
      height: 22,
      borderRadius: 4,
      border: '1px solid var(--wf-hairline)',
      background: '#fafafa'
    }
  })))))));
}
function dot(c) {
  return {
    width: 11,
    height: 11,
    borderRadius: '50%',
    background: c,
    display: 'inline-block'
  };
}
window.Hero = Hero;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/NavBar.jsx
try { (() => {
// Webflow marketing — top navigation bar
function NavBar() {
  const {
    Button
  } = window.WebflowDesignSystem_d1d7ab;
  const links = ['Platform', 'Solutions', 'Resources', 'Enterprise', 'Pricing'];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      position: 'sticky',
      top: 0,
      zIndex: 20,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: 'var(--wf-space-lg) var(--wf-space-3xl)',
      background: 'var(--wf-canvas)',
      borderBottom: '1px solid var(--wf-hairline)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--wf-space-3xl)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 10
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 30,
      height: 30,
      borderRadius: 'var(--wf-radius-sm)',
      background: 'var(--wf-primary)',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: 600,
      fontSize: 18
    }
  }, "W"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 600,
      fontSize: 22,
      letterSpacing: '-0.4px',
      color: 'var(--wf-ink)'
    }
  }, "Webflow")), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: 'flex',
      gap: 'var(--wf-space-2xl)'
    }
  }, links.map(l => /*#__PURE__*/React.createElement("a", {
    key: l,
    href: "#",
    style: {
      font: 'var(--wf-body-sm-strong)',
      fontFamily: 'var(--wf-font-sans)',
      color: 'var(--wf-ink)',
      textDecoration: 'none',
      display: 'flex',
      alignItems: 'center',
      gap: 4
    }
  }, l, (l === 'Platform' || l === 'Solutions' || l === 'Resources') && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      color: 'var(--wf-mute)'
    }
  }, "\u25BE"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 'var(--wf-space-lg)'
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    style: {
      font: 'var(--wf-body-sm-strong)',
      fontFamily: 'var(--wf-font-sans)',
      color: 'var(--wf-ink)',
      textDecoration: 'none'
    }
  }, "Log in"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "sm"
  }, "Contact sales"), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm"
  }, "Get started \u2014 it's free")));
}
window.NavBar = NavBar;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/NavBar.jsx", error: String((e && e.message) || e) }); }

// ui_kits/marketing/PricingSection.jsx
try { (() => {
// Webflow marketing — pricing tiers with monthly/annual toggle
function PricingSection() {
  const {
    Card,
    Button,
    Eyebrow,
    Badge
  } = window.WebflowDesignSystem_d1d7ab;
  const [annual, setAnnual] = React.useState(true);
  const tiers = [{
    name: 'Starter',
    m: 0,
    a: 0,
    blurb: 'For exploring Webflow.',
    feats: ['2 pages', 'Webflow.io domain', '50 CMS items'],
    cta: 'Start free',
    featured: false
  }, {
    name: 'Basic',
    m: 23,
    a: 18,
    blurb: 'For a simple site.',
    feats: ['Custom domain', '150 pages', '0 CMS items', 'Form submissions'],
    cta: 'Choose Basic',
    featured: false
  }, {
    name: 'CMS',
    m: 29,
    a: 23,
    blurb: 'For blogs & content sites.',
    feats: ['Everything in Basic', '2,000 CMS items', 'Site search', '3 content editors'],
    cta: 'Choose CMS',
    featured: true
  }, {
    name: 'Business',
    m: 49,
    a: 39,
    blurb: 'For high-traffic sites.',
    feats: ['Everything in CMS', '10,000 CMS items', 'Uptime SLA', '10 content editors'],
    cta: 'Choose Business',
    featured: false
  }];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: '72px var(--wf-space-3xl)',
      maxWidth: 1200,
      margin: '0 auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: 'center'
    }
  }, /*#__PURE__*/React.createElement(Eyebrow, {
    color: "var(--wf-accent-blue-deep)"
  }, "Pricing"), /*#__PURE__*/React.createElement("h2", {
    style: {
      font: 'var(--wf-display-lg)',
      color: 'var(--wf-ink)',
      margin: '12px 0 0'
    }
  }, "Plans for every stage")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'center',
      marginTop: 'var(--wf-space-2xl)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      border: '1px solid var(--wf-hairline)',
      borderRadius: 'var(--wf-radius-sm)',
      padding: 3,
      background: 'var(--wf-canvas)'
    }
  }, [['Monthly', false], ['Annual', true]].map(([label, val]) => /*#__PURE__*/React.createElement("button", {
    key: label,
    onClick: () => setAnnual(val),
    style: {
      font: 'var(--wf-body-sm-strong)',
      fontFamily: 'var(--wf-font-sans)',
      cursor: 'pointer',
      padding: '8px 18px',
      borderRadius: 'var(--wf-radius-xs)',
      border: 'none',
      background: annual === val ? 'var(--wf-primary)' : 'transparent',
      color: annual === val ? 'var(--wf-on-primary)' : 'var(--wf-ink)',
      transition: 'background .15s ease, color .15s ease'
    }
  }, label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(4, 1fr)',
      gap: 'var(--wf-space-lg)',
      marginTop: 'var(--wf-space-3xl)',
      alignItems: 'start'
    }
  }, tiers.map(t => /*#__PURE__*/React.createElement(Card, {
    key: t.name,
    elevated: t.featured,
    strong: t.featured,
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--wf-space-lg)',
      minHeight: 380,
      position: 'relative'
    }
  }, t.featured && /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      top: 16,
      right: 16
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "info"
  }, "Most popular")), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--wf-display-xs)',
      color: 'var(--wf-ink)'
    }
  }, t.name), /*#__PURE__*/React.createElement("div", {
    style: {
      font: 'var(--wf-body-sm)',
      color: 'var(--wf-mute)',
      marginTop: 4
    }
  }, t.blurb)), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--wf-display-md)',
      color: 'var(--wf-ink)'
    }
  }, "$", annual ? t.a : t.m), /*#__PURE__*/React.createElement("span", {
    style: {
      font: 'var(--wf-body-sm)',
      color: 'var(--wf-mute)'
    }
  }, "/mo")), /*#__PURE__*/React.createElement(Button, {
    variant: t.featured ? 'primary' : 'secondary',
    style: {
      width: '100%'
    }
  }, t.cta), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--wf-space-sm)',
      marginTop: 'var(--wf-space-xs)'
    }
  }, t.feats.map(f => /*#__PURE__*/React.createElement("div", {
    key: f,
    style: {
      display: 'flex',
      gap: 8,
      alignItems: 'flex-start',
      font: 'var(--wf-body-sm)',
      color: 'var(--wf-body)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: 'var(--wf-accent-green)',
      fontWeight: 600
    }
  }, "\u2713"), f)))))));
}
window.PricingSection = PricingSection;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/marketing/PricingSection.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Eyebrow = __ds_scope.Eyebrow;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.CategoryCard = __ds_scope.CategoryCard;

})();

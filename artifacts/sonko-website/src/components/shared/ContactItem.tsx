/**
 * ContactItem — icon + primary text + optional secondary label.
 *
 * Reusable across the dark contact panel, footer columns, and the
 * mobile header drawer. Hover: SONKO red + translateX(3px).
 * Min-height 44px keeps tap targets accessible on mobile.
 *
 * Icons must use currentColor (Lucide: stroke="currentColor",
 * react-icons: fill="currentColor") so they inherit the hover colour.
 */
import type { ReactNode } from 'react';

interface ContactItemProps {
  icon: ReactNode;
  /** Primary text — accepts a string or a JSX fragment (e.g. multi-line address) */
  primary: string | ReactNode;
  /** Secondary label shown below primary in a muted colour */
  secondary?: string;
  href: string;
  target?: '_blank' | '_self';
  rel?: string;
  ariaLabel?: string;
  onClick?: () => void;
  /** true = white text on dark bg (default), false = grey on white bg */
  onDark?: boolean;
  /** Hides secondary text; tightens icon alignment for compact footer rows */
  compact?: boolean;
  testId?: string;
}

export function ContactItem({
  icon,
  primary,
  secondary,
  href,
  target,
  rel,
  ariaLabel,
  onClick,
  onDark = true,
  compact = false,
  testId,
}: ContactItemProps) {
  const primaryCol = onDark ? '#ffffff' : '#898989';
  const secondaryCol = onDark ? 'rgba(255,255,255,.45)' : '#b8b8b8';
  const accent = '#DE131E';

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      aria-label={ariaLabel}
      onClick={onClick}
      data-testid={testId}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        minHeight: '44px',
        padding: '4px 0',
        textDecoration: 'none',
        color: primaryCol,
        cursor: 'pointer',
        transition: 'color .18s ease, transform .18s ease',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.color = accent;
        e.currentTarget.style.transform = 'translateX(3px)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.color = primaryCol;
        e.currentTarget.style.transform = 'translateX(0)';
      }}
    >
      {/* Icon */}
      <span
        style={{
          flexShrink: 0,
          display: 'flex',
          alignItems: 'center',
          paddingTop: !compact && secondary ? '2px' : '0',
        }}
      >
        {icon}
      </span>

      {/* Text */}
      <span style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span
          style={{
            display: 'block',
            fontSize: '14px',
            fontWeight: 500,
            lineHeight: 1.4,
            color: 'inherit',
          }}
        >
          {primary}
        </span>
        {!compact && secondary && (
          <span
            style={{
              display: 'block',
              fontSize: '12px',
              lineHeight: 1.3,
              color: secondaryCol,
            }}
          >
            {secondary}
          </span>
        )}
      </span>
    </a>
  );
}

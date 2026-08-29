/*
 * The mark as delivered: two stacked bars of equal weight, reading as an equals
 * sign — two legs of equal value, exchanged. Geometry is taken straight from the
 * source lockup (public/brand/logo-source.png); the wordmark is the delivered
 * artwork vectorised, not re-set in a type family.
 *
 * Source measurements, in source pixels:
 *   bar 227 x 62 · gap 47 · mark-to-wordmark 82.8 · wordmark 728 x 250
 *
 * Clear space on all sides equals the height of one bar. `LogoLockup` renders
 * the trimmed artwork, so apply that clear space as padding at the call site.
 */

/** Bars only, in `currentColor`. Use where the mark must inherit a colour. */
export function LogoMark({
  className = '',
  height = 20,
}: {
  className?: string;
  height?: number;
}) {
  return (
    <svg
      viewBox="0 0 227 171"
      height={height}
      width={(height * 227) / 171}
      role="img"
      aria-label="Privity"
      className={className}
    >
      <rect x="0" y="0" width="227" height="62" fill="currentColor" />
      <rect x="0" y="109" width="227" height="62" fill="currentColor" />
    </svg>
  );
}

const RATIO = 1037.8 / 250;

/**
 * Full lockup. `ground` picks the artwork: on paper the bars stay brand and the
 * wordmark goes ink. Served as a file rather than inlined so the 9 KB of traced
 * outline never enters the JS bundle.
 */
export function LogoLockup({
  className = '',
  height = 26,
  ground = 'ink',
  priority = false,
}: {
  className?: string;
  height?: number;
  ground?: 'ink' | 'paper';
  priority?: boolean;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={ground === 'paper' ? '/brand/logo-lockup-light.svg' : '/brand/logo-lockup.svg'}
      alt="Privity"
      width={Math.round(height * RATIO)}
      height={height}
      style={{ height, width: height * RATIO }}
      className={className}
      fetchPriority={priority ? 'high' : undefined}
    />
  );
}

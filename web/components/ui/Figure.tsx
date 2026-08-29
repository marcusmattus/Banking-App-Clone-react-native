/**
 * Figure — every number, amount, timestamp and count goes through this.
 * Mono, tabular, right-aligned by default so decimals line up down a column.
 */
export function Figure({
  value,
  unit,
  align = 'right',
  size = 'mono',
  className = '',
}: {
  value: string | number;
  unit?: string;
  align?: 'left' | 'right';
  size?: 'mono' | 'mono-sm';
  className?: string;
}) {
  return (
    <span
      className={[
        'font-mono tabular-nums whitespace-nowrap',
        size === 'mono' ? 'text-mono' : 'text-mono-sm',
        align === 'right' ? 'text-right' : 'text-left',
        className,
      ].join(' ')}
    >
      {value}
      {unit ? <span className="text-muted"> {unit}</span> : null}
    </span>
  );
}

const GROUPED = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatAmount(n: number, decimals = 2): string {
  if (decimals === 2) return GROUPED.format(n);
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(n);
}

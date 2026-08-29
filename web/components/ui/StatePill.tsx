export type State =
  | 'settled'
  | 'pending'
  | 'direct'
  | 'offer'
  | 'rejected'
  | 'withheld';

/**
 * StatePill — the ledger's own vocabulary, never softened.
 * Brand purple is deliberately absent here: a status is data, and data is
 * coloured by visibility and outcome, never by brand.
 *
 * `tone` picks the palette for the ground the pill sits on. On a paper row the
 * dark-ground state colours fall below AA, so they have on-paper counterparts.
 */
const ON_INK: Record<State, string> = {
  settled: 'text-settled border-settled/45 bg-settled/12',
  direct: 'text-settled border-settled/45 bg-settled/12',
  pending: 'text-pending border-pending/45 bg-pending/12',
  offer: 'text-pending border-pending/45 bg-pending/12',
  rejected: 'text-rejected border-rejected/45 bg-rejected/12',
  withheld: 'text-muted border-withheld bg-withheld',
};

const ON_PAPER: Record<State, string> = {
  settled: 'text-settled-ink border-settled-ink/40 bg-settled-ink/10',
  direct: 'text-settled-ink border-settled-ink/40 bg-settled-ink/10',
  pending: 'text-pending-ink border-pending-ink/40 bg-pending-ink/10',
  offer: 'text-pending-ink border-pending-ink/40 bg-pending-ink/10',
  rejected: 'text-rejected-ink border-rejected-ink/40 bg-rejected-ink/10',
  withheld: 'text-ink/60 border-ink/25 bg-ink/10',
};

const SIZES = {
  /** Standalone, in prose and on cards. */
  default: 'text-mono-sm px-1.5 py-0.5',
  /** Inside a dense table, where the row budget is tight at 375px. */
  compact: 'text-[10px] px-1 py-0.5 sm:text-mono-sm sm:px-1.5',
} as const;

export function StatePill({
  state,
  label,
  tone = 'ink',
  size = 'default',
  className = '',
}: {
  state: State;
  label?: string;
  tone?: 'ink' | 'paper';
  size?: keyof typeof SIZES;
  className?: string;
}) {
  return (
    <span
      className={[
        'inline-flex items-center whitespace-nowrap border',
        'font-mono uppercase tracking-[0.08em] leading-none',
        'rounded-[2px]',
        SIZES[size],
        tone === 'paper' ? ON_PAPER[state] : ON_INK[state],
        className,
      ].join(' ')}
    >
      {label ?? state}
    </span>
  );
}

import { WithheldBlock } from '@/components/ui/WithheldBlock';
import { StatePill } from '@/components/ui/StatePill';
import type { BlotterRow } from '@/lib/blotter';

/*
 * Blotter — the settlement table, shared by the landing hero and the dashboard.
 *
 * Six columns on desktop; four on mobile (TIME · INSTRUMENT · UNITS · STATE).
 * The withheld treatment survives the cut, because it is the point.
 *
 * No JavaScript: the stream-in and the final resolve are CSS animations, so
 * `prefers-reduced-motion` lands every row on its end state on first paint.
 */

const GRID =
  'grid items-center gap-x-2 px-3 sm:gap-x-4 sm:px-5 ' +
  'grid-cols-[56px_minmax(0,1fr)_minmax(0,1fr)_58px] ' +
  'sm:grid-cols-[76px_minmax(0,1.05fr)_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,1.2fr)_84px]';

/* 11px on mobile so the four surviving columns hold real values rather than
   ellipses — a truncated figure is not a figure. */
const CELL_TEXT = 'text-[11px] sm:text-mono-sm';

const WIDE_ONLY = 'hidden sm:block';

function Cell({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`min-w-0 truncate font-mono ${CELL_TEXT} ${className}`}>
      {children}
    </div>
  );
}

/** A value on the resolving row: block first, then the value itself. */
function Resolving({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block max-w-full align-middle">
      <span className="resolve-text block truncate">{children}</span>
      <span
        aria-hidden
        className="resolve-block withheld-fill absolute inset-x-0 top-1/2 h-[13px] -translate-y-1/2 rounded-[1px]"
      />
    </span>
  );
}

export function Blotter({
  rows,
  caption,
  title,
  meta,
  animate = true,
}: {
  rows: BlotterRow[];
  caption?: string;
  title: string;
  meta?: React.ReactNode;
  /** The hero streams in once. The dashboard renders resolved. */
  animate?: boolean;
}) {
  return (
    <section
      aria-label={title}
      className="bg-slate border border-withheld rounded-[2px]"
    >
      <header className="flex items-center justify-between gap-4 border-b border-withheld px-3 py-3 sm:px-5">
        <h2 className="font-display text-[15px] font-semibold tracking-[-0.01em]">
          {title}
        </h2>
        <div className="hidden sm:block">{meta}</div>
      </header>

      <div role="table" aria-label={title}>
        <div
          role="row"
          className={`${GRID} border-b border-withheld py-2.5 font-mono ${CELL_TEXT} uppercase tracking-[0.06em] text-muted sm:tracking-[0.08em]`}
        >
          <div role="columnheader" className="truncate">
            Time
          </div>
          <div role="columnheader" className="truncate">
            Instrument
          </div>
          <div role="columnheader" className="truncate text-right">
            Units
          </div>
          <div role="columnheader" className={`${WIDE_ONLY} text-right`}>
            Consideration
          </div>
          <div role="columnheader" className={WIDE_ONLY}>
            Counterparty
          </div>
          <div role="columnheader" className="truncate text-right">
            State
          </div>
        </div>

        {rows.map((row, i) =>
          row.kind === 'withheld' ? (
            <div
              key={row.time}
              role="row"
              style={animate ? ({ '--i': i } as React.CSSProperties) : undefined}
              className={`${GRID} ${animate ? 'blotter-row' : ''} border-b border-withheld/60 py-2 last:border-b-0`}
            >
              <Cell className="text-muted">{row.time}</Cell>
              <Cell>
                <WithheldBlock width={row.widths[0]} height={13} />
              </Cell>
              <Cell className="text-right">
                <WithheldBlock width={row.widths[1]} height={13} />
              </Cell>
              <Cell className={`${WIDE_ONLY} text-right`}>
                <WithheldBlock width={row.widths[2]} height={13} />
              </Cell>
              <Cell className={WIDE_ONLY}>
                <WithheldBlock width={row.widths[3]} height={13} />
              </Cell>
              <Cell className="text-right">
                <WithheldBlock width="100%" height={15} />
              </Cell>
            </div>
          ) : (
            <div
              key={row.time}
              role="row"
              style={animate ? ({ '--i': i } as React.CSSProperties) : undefined}
              className={`${GRID} ${
                animate ? 'blotter-row resolve-bg' : 'bg-paper text-ink'
              } border-b border-withheld/60 py-2 last:border-b-0`}
            >
              <Cell>
                <Resolving>{row.time}</Resolving>
              </Cell>
              <Cell>
                <Resolving>{row.instrument}</Resolving>
              </Cell>
              <Cell className="text-right">
                <Resolving>{row.units}</Resolving>
              </Cell>
              <Cell className={`${WIDE_ONLY} text-right`}>
                <Resolving>{row.consideration}</Resolving>
              </Cell>
              <Cell className={WIDE_ONLY}>
                <Resolving>{row.counterparty}</Resolving>
              </Cell>
              <Cell className="flex justify-end">
                <Resolving>
                  <StatePill
                    state={row.state}
                    label={row.stateLabel}
                    tone="paper"
                    size="compact"
                  />
                </Resolving>
              </Cell>
            </div>
          ),
        )}
      </div>

      {caption ? (
        <p className="border-t border-withheld px-3 py-3 font-mono text-mono-sm text-muted sm:px-5">
          {caption}
        </p>
      ) : null}
    </section>
  );
}

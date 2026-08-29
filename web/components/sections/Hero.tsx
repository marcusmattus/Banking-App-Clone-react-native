import { Blotter } from '@/components/Blotter';
import { ButtonLink } from '@/components/ui/Button';
import { HERO_ROWS } from '@/lib/blotter';

/*
 * The claim is made in the headline and demonstrated in the blotter below it,
 * so the copy sits in two columns on wide screens: it costs no reading comfort
 * and puts the row that resolves inside the first screen.
 */
export function Hero() {
  return (
    <section
      id="top"
      className="mx-auto max-w-[1180px] px-4 pt-10 pb-20 sm:px-8 sm:pt-12 sm:pb-28"
    >
      <div className="lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.85fr)] lg:items-end lg:gap-x-16">
        <div>
          <p className="font-mono text-mono-sm uppercase tracking-[0.14em] text-muted">
            Private by design. Built on Canton.
          </p>
          <h1 className="mt-4 max-w-[15ch] font-display text-[2.75rem] leading-[1.05] font-bold tracking-[-0.03em] sm:text-display-2 lg:text-display-1">
            Both legs, one transaction, no audience.
          </h1>
        </div>

        <div className="mt-6 lg:mt-0 lg:pb-2.5">
          <p className="max-w-[52ch] text-body text-muted">
            Tokenised allocations settled atomically against stablecoin on
            Canton. Counterparties see the trade. Nobody else does.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <ButtonLink href="#access" variant="primary">
              Request access
            </ButtonLink>
            <ButtonLink href="#offerings" variant="ghost">
              View offerings
            </ButtonLink>
          </div>
        </div>
      </div>

      <div className="mt-10 sm:mt-12">
        <Blotter
          title="Settlement blotter"
          rows={HERO_ROWS}
          meta={
            <span className="font-mono text-mono-sm text-muted">
              one synchroniser · 14:31–14:32 UTC
            </span>
          }
          caption="11 of 12 transactions on this synchroniser were not sent to you."
        />
      </div>
    </section>
  );
}

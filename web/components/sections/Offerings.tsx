import { headers } from 'next/headers';
import { EmptyState } from '@/components/ui/EmptyState';
import { ButtonLink } from '@/components/ui/Button';
import { OFFERINGS, type Offering } from '@/lib/offerings';

/** Terms come from the offering book; the subscribe action does not. */
async function loadOfferings(): Promise<{
  offerings: Offering[];
  stale: boolean;
}> {
  try {
    const h = await headers();
    const host = h.get('host');
    const proto = h.get('x-forwarded-proto') ?? 'http';
    if (!host) return { offerings: OFFERINGS, stale: true };

    const res = await fetch(`${proto}://${host}/api/offerings`, {
      next: { revalidate: 30 },
    });
    if (!res.ok) return { offerings: OFFERINGS, stale: true };
    const data = (await res.json()) as { offerings: Offering[] };
    return { offerings: data.offerings, stale: false };
  } catch {
    // A stale book is honest; a confidently wrong one is not.
    return { offerings: OFFERINGS, stale: true };
  }
}

function Term({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <dt className="font-mono text-mono-sm uppercase tracking-[0.08em] text-muted">
        {label}
      </dt>
      <dd className="font-mono text-mono tabular-nums">{value}</dd>
    </div>
  );
}

function OfferingCard({ offering: o }: { offering: Offering }) {
  const taken = 1 - o.unitsRemaining / o.totalUnits;

  return (
    <li className="flex flex-col rounded-[2px] border border-withheld bg-slate">
      <header className="border-b border-withheld px-5 py-4">
        <p className="font-mono text-mono uppercase tracking-[0.06em]">
          {o.symbol}
        </p>
        <p className="mt-1 text-body-sm text-muted">
          {o.name} · {o.kindLabel}
        </p>
      </header>

      <dl className="grid grid-cols-2 gap-5 px-5 py-5">
        <Term
          label="Price per unit"
          value={
            <>
              {o.pricePerUnit}{' '}
              <span className="text-muted">{o.settlementAsset}</span>
            </>
          }
        />
        <Term
          label="Minimum"
          value={
            <>
              {o.minAllocation}{' '}
              <span className="text-muted">{o.settlementAsset}</span>
            </>
          }
        />
        <Term
          label="Size"
          value={
            <>
              {o.size} <span className="text-muted">{o.settlementAsset}</span>
            </>
          }
        />
        <Term label="Closes" value={o.closesAt} />
      </dl>

      <div className="mt-auto px-5 pb-5">
        <div className="flex items-baseline justify-between font-mono text-mono-sm text-muted">
          <span className="uppercase tracking-[0.08em]">Allocated</span>
          <span className="tabular-nums text-paper">
            {Math.round(taken * 100)}%
          </span>
        </div>
        <div
          className="mt-2 h-[3px] w-full bg-withheld"
          role="img"
          aria-label={`${Math.round(taken * 100)} per cent of this offering allocated`}
        >
          <div
            className="h-full bg-paper"
            style={{ width: `${Math.round(taken * 100)}%` }}
          />
        </div>
      </div>

    </li>
  );
}

export async function Offerings() {
  const { offerings, stale } = await loadOfferings();

  return (
    <section
      id="offerings"
      className="mx-auto max-w-[1180px] border-t border-withheld px-4 py-20 sm:px-8 sm:py-28"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-mono text-mono-sm uppercase tracking-[0.14em] text-muted">
            Open offerings
          </p>
          <h2 className="mt-4 max-w-[24ch] font-display text-display-3 font-semibold tracking-[-0.02em] sm:text-[2.5rem]">
            Terms are public. Acting on them is not.
          </h2>
          {/*
            Unauthenticated: the terms are here and the subscribe action is not.
            Not a disabled button behind a lock — what you cannot act on is
            absent, and the reason is stated once rather than per card.
          */}
          <p className="mt-5 max-w-[62ch] font-mono text-mono-sm text-muted">
            Subscribing requires a party and a current eligibility contract, so
            there is no subscribe action here. Request access to act on these
            terms.
          </p>
        </div>
        {stale ? (
          <p className="font-mono text-mono-sm text-pending">
            Showing the last known book — the offering service did not respond.
          </p>
        ) : null}
      </div>

      {offerings.length === 0 ? (
        <EmptyState
          className="mt-14"
          title="No offerings are open"
          body="Nothing is accepting subscriptions right now. Offerings appear here as issuers open them; request access to be notified when the next one opens."
          action={
            <ButtonLink href="#access" variant="ghost" size="sm">
              Request access
            </ButtonLink>
          }
        />
      ) : (
        <ul className="mt-14 grid gap-5 lg:grid-cols-3">
          {offerings.map((o) => (
            <OfferingCard key={o.id} offering={o} />
          ))}
        </ul>
      )}
    </section>
  );
}

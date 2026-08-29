import { StatePill, type State } from '@/components/ui/StatePill';

type Mechanic = {
  kind: State;
  label: string;
  headline: string;
  body: string;
  outcome: string;
  outcomeState: State;
  outcomeLabel: string;
};

/* Section 3 — the ledger's vocabulary, not a set of invented tiers. All three
   carry the same weight: the refusal is the most credible of them. */
const MECHANICS: Mechanic[] = [
  {
    kind: 'direct',
    label: 'direct',
    headline: 'The receiver holds a live pre-approval.',
    body: 'Units and payment swap in one transaction. There is no interval in which one leg has moved and the other has not, because there is no second transaction.',
    outcome: 'Balances move on submission.',
    outcomeState: 'settled',
    outcomeLabel: 'settled',
  },
  {
    kind: 'offer',
    label: 'offer',
    headline: 'No pre-approval, so an instruction is created.',
    body: 'A TransferInstruction sits on the ledger until the receiver accepts it. Nothing has been transferred. The balance does not move until acceptance, and the record says so.',
    outcome: 'No balance has moved.',
    outcomeState: 'pending',
    outcomeLabel: 'pending',
  },
  {
    kind: 'rejected',
    label: 'rejected',
    headline: 'The buyer’s eligibility contract did not permit it.',
    body: 'The Subscribe choice requires a non-expired Eligibility contract for the buyer. Where there is none, the transaction does not commit. The ledger refused, not the backend.',
    outcome: 'No transfer occurred.',
    outcomeState: 'rejected',
    outcomeLabel: 'rejected',
  },
];

export function Settlement() {
  return (
    <section
      id="settlement"
      className="mx-auto max-w-[1180px] border-t border-withheld px-4 py-20 sm:px-8 sm:py-28"
    >
      <p className="font-mono text-mono-sm uppercase tracking-[0.14em] text-muted">
        How settlement works
      </p>
      <h2 className="mt-4 max-w-[26ch] font-display text-display-3 font-semibold tracking-[-0.02em] sm:text-[2.5rem]">
        Three outcomes. The interface names the one that happened.
      </h2>

      <ul className="mt-14 grid gap-5 lg:grid-cols-3">
        {MECHANICS.map((m) => (
          <li
            key={m.kind}
            className="flex flex-col rounded-[2px] border border-withheld bg-slate p-5 sm:p-6"
          >
            <StatePill
              state={m.kind}
              label={m.label}
              className="self-start"
            />
            <h3 className="mt-5 font-display text-[19px] leading-[1.25] font-semibold tracking-[-0.015em]">
              {m.headline}
            </h3>
            <p className="mt-3 text-body-sm text-muted">{m.body}</p>
            <div className="mt-6 flex items-center gap-3 border-t border-withheld pt-4">
              <StatePill state={m.outcomeState} label={m.outcomeLabel} />
              <span className="font-mono text-mono-sm text-muted">
                {m.outcome}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

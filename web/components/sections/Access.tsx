const STATEMENTS = [
  {
    term: 'What this is',
    body: 'A permissioned settlement venue for tokenised company allocations and fund units on the Canton Network. It is not a public exchange and there is no secondary order book.',
  },
  {
    term: 'Who can transact',
    body: 'Professional investors and institutions that meet the eligibility requirements of the issuer of a given offering. Access is granted per party, not per email address.',
  },
  {
    term: 'What eligibility means',
    body: 'An Eligibility contract issued to your party, carrying a jurisdiction, a tier and an expiry. The Subscribe choice requires it. Where it is absent or expired the ledger will not commit the transaction.',
  },
  {
    term: 'What we settle',
    body: 'Tokenised allocations and fund units against a stablecoin holding, as a single atomic transaction. If one leg fails, no transfer occurred.',
  },
  {
    term: 'Custody',
    body: 'Privity hosts a managed party on your behalf and submits on your instruction. Your party ID is shown throughout the interface. This is custodial and we do not describe it otherwise.',
  },
  {
    term: 'Privacy',
    body: 'Canton participants receive only the transactions they are party to. Withheld data on this page is not hidden by the interface — it was never sent to the node.',
  },
];

/* Section 5 — full width, paper on slate. Prominence here is a trust signal. */
export function Access() {
  return (
    <section
      id="access"
      className="border-y border-withheld bg-slate"
    >
      <div className="mx-auto max-w-[1180px] px-4 py-20 sm:px-8 sm:py-28">
        <p className="font-mono text-mono-sm uppercase tracking-[0.14em] text-muted">
          Access and compliance
        </p>
        <h2 className="mt-4 max-w-[28ch] font-display text-display-3 font-semibold tracking-[-0.02em] sm:text-[2.5rem]">
          Read this before you request access.
        </h2>

        <dl className="mt-14 grid gap-x-12 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
          {STATEMENTS.map((s) => (
            <div key={s.term} className="border-t border-withheld pt-5">
              <dt className="font-display text-[17px] font-semibold tracking-[-0.01em]">
                {s.term}
              </dt>
              <dd className="mt-2.5 text-body-sm text-muted">{s.body}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-withheld pt-8">
          <a
            href="mailto:access@privity.example"
            className="inline-flex h-11 items-center justify-center rounded-[2px] bg-brand px-5 text-body-sm font-medium text-paper transition-colors duration-[120ms] hover:bg-brand/85"
          >
            Request access
          </a>
          <p className="font-mono text-mono-sm text-muted">
            You will be asked for your institution, jurisdiction and the
            eligibility tier you hold.
          </p>
        </div>
      </div>
    </section>
  );
}

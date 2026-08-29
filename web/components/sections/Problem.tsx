import { WithheldBlock } from '@/components/ui/WithheldBlock';
import { PartyId } from '@/components/ui/PartyId';
import { StatePill } from '@/components/ui/StatePill';
import { DEMO_PARTY, DEMO_PARTY_SHORT } from '@/lib/demo';

function Row({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-withheld/60 px-4 py-2.5 last:border-b-0 sm:px-5">
      <span className="font-mono text-mono-sm uppercase tracking-[0.08em] text-muted">
        {label}
      </span>
      <span className="min-w-0 truncate font-mono text-mono tabular-nums">
        {children}
      </span>
    </div>
  );
}

function PanelHeader({
  title,
  note,
}: {
  title: string;
  note: string;
}) {
  return (
    <header className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 border-b border-withheld px-4 py-3 sm:px-5">
      <h3 className="font-display text-[17px] font-semibold tracking-[-0.01em]">
        {title}
      </h3>
      <p className="font-mono text-mono-sm text-muted">{note}</p>
    </header>
  );
}

/* Section 2 — the argument. Both panels describe the same party on the same
   day. The only difference is who was sent the data. */
export function Problem() {
  return (
    <section
      id="problem"
      className="mx-auto max-w-[1180px] border-t border-withheld px-4 py-20 sm:px-8 sm:py-28"
    >
      <p className="font-mono text-mono-sm uppercase tracking-[0.14em] text-muted">
        The problem
      </p>
      <h2 className="mt-4 max-w-[24ch] font-display text-display-3 font-semibold tracking-[-0.02em] sm:text-[2.5rem]">
        One address on a public chain is a full disclosure document.
      </h2>

      <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_290px_minmax(0,1fr)] lg:gap-0">
        {/* Public chain — everyone is party to it, so everything is legible. */}
        <div className="rounded-[2px] border border-withheld bg-slate">
          <PanelHeader title="Public chain" note="everyone sees this" />
          <Row label="Address">0x1a2b4c…9c8d</Row>
          <Row label="Balance">
            4,231,241.72 <span className="text-muted">USDC</span>
          </Row>
          <Row label="Token holdings">12</Row>
          <Row label="Transactions">1,384</Row>
          <Row label="Counterparties">47</Row>
          <div className="border-t border-withheld px-4 py-3 sm:px-5">
            <p className="mb-2.5 font-mono text-mono-sm uppercase tracking-[0.08em] text-muted">
              Recent transfers
            </p>
            <ul className="space-y-1.5 font-mono text-mono-sm tabular-nums">
              <li className="flex justify-between gap-3">
                <span className="truncate text-muted">0x77c1…4a09</span>
                <span>250,000.00 USDC</span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="truncate text-muted">0x0e93…b120</span>
                <span>1,400,000.00 USDC</span>
              </li>
              <li className="flex justify-between gap-3">
                <span className="truncate text-muted">0xd4a8…7f31</span>
                <span>82,500.00 USDC</span>
              </li>
            </ul>
          </div>
        </div>

        {/* The caption sits between the two panels, in both layouts. */}
        <div className="flex flex-col items-center justify-center gap-5 px-2 lg:px-10">
          <span
            aria-hidden
            className="hidden h-16 w-px bg-withheld lg:block"
          />
          <p className="max-w-[20ch] text-balance text-center font-display text-[1.5rem] leading-[1.2] font-semibold tracking-[-0.02em] text-paper">
            Now make the left one your cap table.
          </p>
          <span
            aria-hidden
            className="hidden h-16 w-px bg-withheld lg:block"
          />
        </div>

        {/* Privity — field labels present, values structurally absent. */}
        <div className="rounded-[2px] border border-withheld bg-slate">
          <PanelHeader title="On Privity" note="you see what you are party to" />
          <Row label="Party">
            <PartyId id={DEMO_PARTY} />
          </Row>
          <Row label="Balance">
            <WithheldBlock width={132} height={13} />
          </Row>
          <Row label="Token holdings">
            <WithheldBlock width={28} height={13} />
          </Row>
          <Row label="Transactions">1</Row>
          <Row label="Counterparties">1</Row>
          <div className="border-t border-withheld px-4 py-3 sm:px-5">
            <p className="mb-2.5 font-mono text-mono-sm uppercase tracking-[0.08em] text-muted">
              Recent transfers
            </p>
            <ul className="space-y-1.5 font-mono text-mono-sm tabular-nums">
              <li className="flex items-center justify-between gap-3">
                <span className="truncate text-muted">{DEMO_PARTY_SHORT}</span>
                <span>250,000.00 USDC</span>
              </li>
              <li className="flex items-center justify-between gap-3">
                <WithheldBlock width={92} height={13} />
                <WithheldBlock width={112} height={13} />
              </li>
              <li className="flex items-center justify-between gap-3">
                <WithheldBlock width={76} height={13} />
                <WithheldBlock width={124} height={13} />
              </li>
            </ul>
          </div>
        </div>
      </div>

      <p className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-mono-sm text-muted">
        <StatePill state="withheld" label="withheld" />
        Not blurred and not access-controlled at the interface. These values were
        never sent to this participant node.
      </p>
    </section>
  );
}

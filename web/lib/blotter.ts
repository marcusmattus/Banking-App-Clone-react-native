import type { State } from '@/components/ui/StatePill';
import { DEMO_PARTY_SHORT } from '@/lib/demo';

/**
 * A row on the synchroniser you are not party to. There is no data to carry —
 * only the width the value would have occupied. That absence is the point, so
 * it is modelled honestly rather than as a redacted string.
 */
export type WithheldRow = {
  kind: 'withheld';
  time: string;
  /** [instrument, units, consideration, counterparty] widths, in px. */
  widths: [number, number, number, number];
};

export type VisibleRow = {
  kind: 'visible';
  time: string;
  instrument: string;
  units: string;
  consideration: string;
  counterparty: string;
  state: State;
  stateLabel: string;
};

export type BlotterRow = WithheldRow | VisibleRow;

const w = (a: number, b: number, c: number, d: number) =>
  [a, b, c, d] as [number, number, number, number];

/**
 * Twelve rows sequenced on one synchroniser. Eleven were not delivered to this
 * party, so eleven carry no values. The twelfth is ours.
 */
export const HERO_ROWS: BlotterRow[] = [
  { kind: 'withheld', time: '14:32:12', widths: w(96, 74, 118, 132) },
  { kind: 'withheld', time: '14:32:09', widths: w(78, 88, 96, 108) },
  { kind: 'withheld', time: '14:32:07', widths: w(112, 66, 130, 96) },
  { kind: 'withheld', time: '14:32:04', widths: w(86, 92, 104, 140) },
  { kind: 'withheld', time: '14:32:01', widths: w(102, 70, 88, 116) },
  { kind: 'withheld', time: '14:31:59', widths: w(72, 84, 122, 100) },
  { kind: 'withheld', time: '14:31:56', widths: w(118, 62, 110, 128) },
  { kind: 'withheld', time: '14:31:54', widths: w(90, 96, 94, 112) },
  { kind: 'withheld', time: '14:31:51', widths: w(104, 78, 126, 92) },
  { kind: 'withheld', time: '14:31:49', widths: w(80, 90, 100, 136) },
  { kind: 'withheld', time: '14:31:47', widths: w(110, 68, 114, 104) },
  {
    kind: 'visible',
    time: '14:31:46',
    instrument: 'AURORA-SEQ-1',
    units: '250,000.0000',
    consideration: '250,000.00 USDC',
    counterparty: DEMO_PARTY_SHORT,
    state: 'settled',
    stateLabel: 'settled',
  },
];

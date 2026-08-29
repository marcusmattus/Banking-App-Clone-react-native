export type TransferKind = 'direct' | 'offer';

export type Offering = {
  id: string;
  symbol: string;
  name: string;
  kind: 'allocation' | 'fund_unit';
  kindLabel: string;
  pricePerUnit: string;
  settlementAsset: string;
  minAllocation: string;
  size: string;
  totalUnits: number;
  unitsRemaining: number;
  closesAt: string;
  /** How a subscription would settle for a party holding a live pre-approval. */
  transferKind: TransferKind;
};

/**
 * Terms are public. Whether a given party may act on them is decided by their
 * eligibility contract on the ledger, not by anything on this list.
 */
export const OFFERINGS: Offering[] = [
  {
    id: 'aurora-seq-1',
    symbol: 'AURORA-SEQ-1',
    name: 'Aurora Sequencing',
    kind: 'allocation',
    kindLabel: 'Tokenised equity',
    pricePerUnit: '1.00',
    settlementAsset: 'USDC',
    minAllocation: '100,000.00',
    size: '5,000,000.00',
    totalUnits: 5_000_000,
    unitsRemaining: 1_840_000,
    closesAt: '2026-09-30',
    transferKind: 'direct',
  },
  {
    id: 'nova-growth-fund',
    symbol: 'NOVA-GROWTH',
    name: 'Nova Growth Fund',
    kind: 'fund_unit',
    kindLabel: 'Tokenised fund units',
    pricePerUnit: '104.20',
    settlementAsset: 'USDC',
    minAllocation: '50,000.00',
    size: '10,000,000.00',
    totalUnits: 95_969,
    unitsRemaining: 61_400,
    closesAt: '2026-10-15',
    transferKind: 'offer',
  },
  {
    id: 'orion-series-a',
    symbol: 'ORION-SER-A',
    name: 'Orion Series A',
    kind: 'allocation',
    kindLabel: 'Tokenised equity',
    pricePerUnit: '2.75',
    settlementAsset: 'USDC',
    minAllocation: '250,000.00',
    size: '7,500,000.00',
    totalUnits: 2_727_272,
    unitsRemaining: 402_100,
    closesAt: '2026-09-12',
    transferKind: 'direct',
  },
];

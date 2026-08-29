import { NextResponse } from 'next/server';
import { OFFERINGS } from '@/lib/offerings';

/**
 * Public read of the offering book. Terms are visible without a session; acting
 * on them is not, because acting requires a party and an eligibility contract.
 */
export async function GET() {
  return NextResponse.json(
    { offerings: OFFERINGS },
    {
      headers: {
        'cache-control': 'public, max-age=30, stale-while-revalidate=120',
      },
    },
  );
}

import { NextResponse } from 'next/server';

import catalogData from '@/data/demo-catalog.json';

/** Demo GET /api/catalog — returns the full 22-product catalog. */
export function GET() {
  return NextResponse.json(catalogData, {
    headers: {
      'Cache-Control': 'public, max-age=60, stale-while-revalidate=300',
    },
  });
}

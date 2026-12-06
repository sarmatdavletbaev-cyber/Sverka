import { NextResponse } from 'next/server';
import { getSourceInfos } from '@/lib/sources/registry';

export const dynamic = 'force-dynamic';

/** Public statuses only. Never returns key values — just the names of required variables. */
export function GET() {
  return NextResponse.json({ sources: getSourceInfos(process.env) });
}

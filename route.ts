import { NextRequest, NextResponse } from 'next/server';
import { parseSearchParams } from '@/lib/filters';
import { rateLimit } from '@/lib/rate-limit';
import { runSearch } from '@/lib/server';

export const dynamic = 'force-dynamic';

export async function GET(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'local';
  if (!rateLimit(`search:${ip}`)) return NextResponse.json({ error: 'Слишком много запросов. Попробуйте через минуту.' }, { status: 429 });
  const t = Date.now();
  try {
    const r = await runSearch(parseSearchParams(req.nextUrl.searchParams));
    return NextResponse.json({ ...r, tookMs: Date.now() - t }, { headers: { 'Cache-Control': 'no-store' } });
  } catch {
    return NextResponse.json({ error: 'Не удалось выполнить поиск' }, { status: 500 });
  }
}

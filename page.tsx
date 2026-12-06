import { Suspense } from 'react';
import ResultsView from '@/components/ResultsView';
import { SkeletonGrid } from '@/components/ui';

export const metadata = { title: 'Результаты поиска' };
export default function ResultsPage() {
  return <Suspense fallback={<SkeletonGrid />}><ResultsView /></Suspense>;
}

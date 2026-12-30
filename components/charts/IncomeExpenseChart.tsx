'use client';

import { useTranslations } from 'next-intl';
import dynamic from 'next/dynamic';

import { ChartSkeleton } from './ChartSkeleton';
import { fullMoney } from './format';
import type { IncomeExpensePoint } from './plot/IncomeExpensePlot';

export type { IncomeExpensePoint };

// Income against what it cost over the published Profit & Loss periods, drawn as
// soft areas per the owner's reference (~/Desktop/mia.png): a dark line for
// income, a lighter one for expenses, gradient fills, horizontal grid only, and
// a solid tooltip card. Cost of goods sold stands on top of operating expenses
// (owner, 2026-12-19), so the gap up to income is what was left; their sum is a
// figure no statement prints, so it is drawn and never written. A business with
// no cost of sales has two areas. Every series comes from the same statement: nothing is
// mixed across sources (spec §3). A period whose statement does not print a
// total is left out by the caller rather than plotted as zero.
//
// The drawing loads on demand; the caption that reads the figures out is
// rendered on the server, so it never waits on Recharts.
const IncomeExpensePlot = dynamic(() => import('./plot/IncomeExpensePlot').then((m) => m.IncomeExpensePlot), {
  ssr: false,
  loading: () => <ChartSkeleton />,
});

export function IncomeExpenseChart({
  points,
  currency,
  summary,
}: {
  points: IncomeExpensePoint[];
  currency: string;
  summary: string;
}) {
  const t = useTranslations('Overview');
  const read = (name: string, cents: number | null) => `${name} ${cents === null ? '—' : fullMoney(cents, currency)}`;
  const hasCogs = points.some((point) => point.cogsCents !== null);

  return (
    <figure>
      <div className="h-[260px] w-full">
        <IncomeExpensePlot points={points} currency={currency} />
      </div>
      <figcaption className="text-muted-foreground mt-2 text-small">
        {summary}
        <span className="sr-only">
          {' '}
          {points
            .map(
              (point) =>
                `${point.label}: ${[
                  read(t('seriesIncome'), point.incomeCents),
                  ...(hasCogs ? [read(t('seriesCogs'), point.cogsCents)] : []),
                  read(t('seriesExpense'), point.expenseCents),
                  ...(point.netCents === null ? [] : [read(t(point.netCents < 0 ? 'chartLost' : 'chartKept'), Math.abs(point.netCents))]),
                ].join(', ')}`,
            )
            .join('. ')}
        </span>
      </figcaption>
    </figure>
  );
}

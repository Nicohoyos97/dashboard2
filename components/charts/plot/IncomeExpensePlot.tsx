'use client';

// The Recharts drawing for IncomeExpenseChart; the figure and its caption stay
// in the wrapper so the screen-reader reading never waits on the chart bundle.
import { useTranslations } from 'next-intl';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis, getNiceTickValues } from 'recharts';

import { SERIES } from '@/lib/charts/palette';

import { CHART_INITIAL, compactMoney, fullMoney, tickLabelWidth } from '../format';

export type IncomeExpensePoint = {
  label: string;
  incomeCents: number | null;
  cogsCents: number | null;
  expenseCents: number | null;
  /** The net income the statement prints: said in the tooltip, never drawn. */
  netCents: number | null;
};

/** Five, as Recharts draws by default. */
const TICKS = 5;

/** The statement's own order, for the tooltip: the areas are declared from the bottom of the stack up. */
const READ_ORDER = ['income', 'cogs', 'expense'];

const area = {
  type: 'monotone',
  strokeWidth: 2.25,
  dot: false,
  activeDot: { r: 4, strokeWidth: 2, stroke: 'var(--chart-surface)' },
  connectNulls: false,
} as const;

export function IncomeExpensePlot({ points, currency }: { points: IncomeExpensePoint[]; currency: string }) {
  const t = useTranslations('Overview');
  const data = points.map((point) => ({
    label: point.label,
    income: point.incomeCents,
    cogs: point.cogsCents,
    expense: point.expenseCents,
    net: point.netCents,
  }));
  const hasCogs = points.some((point) => point.cogsCents !== null);
  const heights = points.flatMap((p) => [p.incomeCents ?? 0, p.expenseCents ?? 0, (p.expenseCents ?? 0) + (p.cogsCents ?? 0)]);
  const ticks = getNiceTickValues([Math.min(0, ...heights), Math.max(100, ...heights)], TICKS);

  return (
    <ResponsiveContainer width="100%" height="100%" minWidth={0} initialDimension={CHART_INITIAL}>
      <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }} accessibilityLayer>
        <defs>
          <linearGradient id="incomeExpense-income" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={SERIES.income} stopOpacity={0.22} />
            <stop offset="100%" stopColor={SERIES.income} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="incomeExpense-expense" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={SERIES.expense} stopOpacity={0.2} />
            <stop offset="100%" stopColor={SERIES.expense} stopOpacity={0} />
          </linearGradient>
          {/* Flatter than the other two: it ends on the expense line, not on the axis. */}
          <linearGradient id="incomeExpense-cogs" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={SERIES.cogs} stopOpacity={0.22} />
            <stop offset="100%" stopColor={SERIES.cogs} stopOpacity={0.1} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--chart-grid)" strokeWidth={1} />
        <XAxis dataKey="label" minTickGap={14} tickLine={false} axisLine={false} tickMargin={10} tick={{ fill: 'var(--chart-axis)', fontSize: 12 }} />
        {/* As wide as its own ticks and nothing more, so the chart starts
            under the card's title instead of a finger's width to its right. */}
        <YAxis
          tickLine={false}
          axisLine={false}
          ticks={ticks}
          domain={[ticks[0] ?? 0, ticks.at(-1) ?? 0]}
          width={tickLabelWidth(ticks, currency)}
          tick={{ fill: 'var(--chart-axis)', fontSize: 12 }}
          tickFormatter={(value: number) => compactMoney(value, currency)}
        />
        <Tooltip
          cursor={{ stroke: 'var(--chart-axis)', strokeWidth: 1, strokeDasharray: '4 4' }}
          content={({ active, label, payload }) => {
            const rows = (payload ?? [])
              .filter((entry) => typeof entry.value === 'number')
              .sort((a, b) => READ_ORDER.indexOf(String(a.dataKey)) - READ_ORDER.indexOf(String(b.dataKey)));
            if (!active || rows.length === 0) return null;
            // The costs are stacked, so the gap under the income line is the
            // answer the reader is after: say it (owner, 2026-12-30).
            const net: unknown = payload?.[0]?.payload?.net;
            return (
              <div className="rounded-xl bg-[var(--chart-tooltip-bg)] px-3.5 py-2.5 text-white shadow-float">
                {rows.map((entry) => (
                  <p key={String(entry.name)} className="not-first:mt-2">
                    <span className="flex items-center gap-1.5 text-caption text-white/70">
                      <span className="size-2 rounded-full" style={{ background: entry.color }} aria-hidden="true" />
                      {String(entry.name)}
                    </span>
                    <span className="block text-heading leading-tight font-bold tabular-nums">
                      {fullMoney(Number(entry.value), currency)}
                    </span>
                  </p>
                ))}
                {typeof net === 'number' && (
                  <p className="mt-2 border-t border-white/20 pt-2">
                    <span className="block text-caption text-white/70">{t(net < 0 ? 'chartLost' : 'chartKept')}</span>
                    <span className="block text-heading leading-tight font-bold tabular-nums">{fullMoney(Math.abs(net), currency)}</span>
                  </p>
                )}
                {typeof label === 'string' && <p className="mt-1.5 text-caption text-white/70">{label}</p>}
              </div>
            );
          }}
        />
        <Area {...area} dataKey="income" name={t('seriesIncome')} stroke={SERIES.income} fill="url(#incomeExpense-income)" />
        <Area {...area} stackId="costs" dataKey="expense" name={t('seriesExpense')} stroke={SERIES.expense} fill="url(#incomeExpense-expense)" />
        {hasCogs && (
          <Area {...area} stackId="costs" dataKey="cogs" name={t('seriesCogs')} stroke={SERIES.cogs} fill="url(#incomeExpense-cogs)" />
        )}
      </AreaChart>
    </ResponsiveContainer>
  );
}

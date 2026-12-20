'use client';

import { ChartPie } from 'lucide-react';
import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { DashboardPanel } from '@/components/admin/dashboard-panel';

type ArticleStatusChartProps = { total: number; published: number };

type Slice = { name: string; value: number; fill: string };

function Donut({ slices, total }: { slices: Slice[]; total: number }) {
  return (
    <div className="relative h-48">
      <ResponsiveContainer width="100%" height="100%">
        <PieChart>
          <Pie data={slices} dataKey="value" innerRadius="68%" outerRadius="100%" stroke="none" />
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <p className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
        <strong className="text-2xl font-semibold tabular-nums">{total}</strong>
        <span className="text-xs text-[var(--muted-foreground)]">articles</span>
      </p>
    </div>
  );
}

export function ArticleStatusChart({ total, published }: ArticleStatusChartProps) {
  const slices: Slice[] = [
    { name: 'Publiés', value: published, fill: 'var(--accent)' },
    { name: 'Non publiés', value: total - published, fill: '#d3bcff' },
  ];

  return (
    <DashboardPanel icon={ChartPie} title="Articles" subtitle="Répartition par statut">
      <Donut slices={slices} total={total} />
      <ul className="flex flex-col gap-2 text-sm">
        {slices.map((slice) => (
          <li key={slice.name} className="flex items-center gap-2">
            <span className="size-3 rounded-full" style={{ background: slice.fill }} aria-hidden />
            <span className="grow">{slice.name}</span>
            <strong className="tabular-nums">{slice.value}</strong>
          </li>
        ))}
      </ul>
    </DashboardPanel>
  );
}

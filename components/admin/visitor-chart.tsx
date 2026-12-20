'use client';

import type { ReactNode } from 'react';
import { ChartColumn } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { DashboardPanel } from '@/components/admin/dashboard-panel';
import type { VisitorPeriod, VisitorPoint } from '@/hooks/useDashboardData';

type VisitorChartProps = {
  data: VisitorPoint[];
  period: VisitorPeriod;
  actions: ReactNode;
};

const subtitles: Record<VisitorPeriod, string> = {
  hourly: 'Visiteurs par heure',
  daily: 'Visiteurs par jour',
  monthly: 'Visiteurs par mois',
};

const axisProps = {
  tickLine: false,
  axisLine: false,
  tick: { fill: 'var(--muted-foreground)', fontSize: 12 },
};

function Plot({ data }: { data: VisitorPoint[] }) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 8, right: 8, bottom: 0, left: 0 }}>
        <defs>
          <linearGradient id="visitorFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity={0.3} />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid vertical={false} stroke="var(--border)" />
        <XAxis dataKey="label" minTickGap={24} {...axisProps} />
        <YAxis allowDecimals={false} width={40} {...axisProps} />
        <Tooltip cursor={{ stroke: 'var(--muted-foreground)', strokeDasharray: '4 4' }}
          contentStyle={{ background: 'var(--primary)', border: 0, borderRadius: 8, color: 'var(--primary-foreground)' }}
          itemStyle={{ color: 'var(--primary-foreground)' }} />
        <Area dataKey="visitors" name="Visiteurs" type="monotone" stroke="var(--accent)" strokeWidth={2}
          fill="url(#visitorFill)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function VisitorChart({ data, period, actions }: VisitorChartProps) {
  return (
    <DashboardPanel icon={ChartColumn} title="Fréquentation" subtitle={subtitles[period]} actions={actions}>
      <div className="h-72">
        {data.length === 0 ? (
          <p className="flex h-full items-center justify-center text-sm text-[var(--muted-foreground)]">
            Aucune visite sur cette période.
          </p>
        ) : (
          <Plot data={data} />
        )}
      </div>
    </DashboardPanel>
  );
}

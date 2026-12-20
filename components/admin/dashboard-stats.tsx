import { Card } from '@heroui/react';
import type { LucideIcon } from 'lucide-react';
import { Area, AreaChart, ResponsiveContainer } from 'recharts';
import type { VisitorPoint } from '@/hooks/useDashboardData';

export type DashboardStat = {
  icon: LucideIcon;
  label: string;
  value: number;
  caption: string;
  /** Recent history drawn beside the figure. Omit when there is none. */
  series?: VisitorPoint[];
  /** Highlights the figure that moves in real time. */
  live?: boolean;
};

const numberFormat = new Intl.NumberFormat('fr-FR');

function Sparkline({ series }: { series: VisitorPoint[] }) {
  return (
    <div className="h-12 w-24 shrink-0" aria-hidden>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={series} margin={{ top: 2, right: 0, bottom: 0, left: 0 }}>
          <Area dataKey="visitors" type="monotone" stroke="var(--accent)" strokeWidth={2}
            fill="var(--accent)" fillOpacity={0.15} isAnimationActive={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

function LiveDot() {
  return (
    <span className="relative flex size-2" aria-hidden>
      <span className="absolute size-full rounded-full bg-[var(--accent)] motion-safe:animate-ping" />
      <span className="relative size-2 rounded-full bg-[var(--accent)]" />
    </span>
  );
}

function StatCard({ icon: Icon, label, value, caption, series, live }: DashboardStat) {
  const surface = live
    ? 'bg-[var(--primary)] text-[var(--primary-foreground)] [--accent:#d3bcff]'
    : 'border border-[var(--border)] bg-[var(--secondary)] text-[var(--foreground)]';

  return (
    <Card className={`gap-4 rounded-2xl p-5 shadow-none ${surface}`}>
      <span className="flex size-10 items-center justify-center rounded-xl bg-[var(--accent)]/15">
        <Icon className="size-5 text-[var(--accent)]" aria-hidden />
      </span>
      <div className="flex items-end justify-between gap-3">
        <div>
          <p className="flex items-center gap-2 text-sm">{live && <LiveDot />}{label}</p>
          <strong className="text-3xl font-semibold tracking-tight tabular-nums">{numberFormat.format(value)}</strong>
        </div>
        {series && series.length > 1 && <Sparkline series={series} />}
      </div>
      <p className="text-xs opacity-70">{caption}</p>
    </Card>
  );
}

export function DashboardStats({ stats }: { stats: DashboardStat[] }) {
  return (
    <div className="grid grid-cols-1 gap-4 [--spacing:0.25rem] md:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </div>
  );
}

import { Card } from '@heroui/react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type DashboardPanelProps = {
  icon: LucideIcon;
  title: string;
  subtitle: string;
  actions?: ReactNode;
  children: ReactNode;
};

export function DashboardPanel({ icon: Icon, title, subtitle, actions, children }: DashboardPanelProps) {
  return (
    <Card className="h-full min-w-0 gap-5 rounded-2xl border border-[var(--border)] bg-[var(--card)] p-5 shadow-none [--spacing:0.25rem]">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/15">
            <Icon className="size-5" aria-hidden />
          </span>
          <div>
            <h2 className="text-base font-semibold">{title}</h2>
            <p className="text-sm text-[var(--muted-foreground)]">{subtitle}</p>
          </div>
        </div>
        {actions}
      </div>
      {children}
    </Card>
  );
}

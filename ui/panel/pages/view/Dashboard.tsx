'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { ToggleButton, ToggleButtonGroup } from '@heroui/react';
import Link from 'next/link';
import { FileText, Footprints, Globe, Plus, Users } from 'lucide-react';
import type { SWRResponse } from 'swr';
import { ArticleStatusChart } from '@/components/admin/article-status-chart';
import { DashboardStats, type DashboardStat } from '@/components/admin/dashboard-stats';
import { ChartSkeleton, LoadError, SectionBoundary, StatsSkeleton } from '@/components/admin/dashboard-states';
import { TopArticles } from '@/components/admin/top-articles';
import { VisitorChart } from '@/components/admin/visitor-chart';
import { useDashboardData, type ArticleMetric, type ArticlePerformance, type DashboardMetrics, type ManagerCredentials, type VisitorPeriod, type VisitorPoint } from '@/hooks/useDashboardData';
import { useDashboardRealtime } from '@/hooks/useDashboardRealtime';
import Events from '../../utils/Events';
import Management from '../../utils/Management';
import Main from '../Main';

const periods: [VisitorPeriod, string][] = [['hourly', 'Heure'], ['daily', 'Jour'], ['monthly', 'Mois']];
const metricChoices: [ArticleMetric, string][] = [['views', 'Vues'], ['likes', "J'aime"], ['dislikes', "Je n'aime pas"], ['visites', 'Visites']];

/** Session of the signed-in manager, following the branch selected in the panel. */
function useManagerCredentials(): ManagerCredentials | null {
  const [branchId, setBranchId] = useState<number>(Number(Main.branch));

  useEffect(() => {
    const listener = { mounted: true };
    Events.on('branch-switch', (branch: number) => setBranchId(Number(branch)), listener as never);
    return () => { listener.mounted = false; };
  }, []);

  const session = Management.data as { id?: number; token?: string };
  if (!session.id || !session.token || !branchId) return null;
  return { managerId: Number(session.id), token: session.token, branchId };
}

function toStats({ visitors, articles, users }: DashboardMetrics, recent?: VisitorPoint[]): DashboardStat[] {
  return [
    { icon: Users, label: 'En ce moment', value: visitors.current, caption: 'Actualisé toutes les 30 secondes', live: true },
    { icon: Footprints, label: 'Visiteurs aujourd’hui', value: visitors.today, caption: 'Tendance des derniers jours', series: recent },
    { icon: Globe, label: 'Visites au total', value: visitors.visits, caption: `${users.active} membres actifs dans l’équipe` },
    { icon: FileText, label: 'Articles publiés', value: articles.published, caption: `sur ${articles.total} articles` },
  ];
}

type ReportProps<Data> = { report: SWRResponse<Data, Error>; skeleton: ReactNode; children: (data: Data) => ReactNode };

function Report<Data>({ report, skeleton, children }: ReportProps<Data>) {
  if (report.data !== undefined) return <SectionBoundary>{children(report.data)}</SectionBoundary>;
  if (!report.error) return skeleton;
  return <LoadError message="Les données n’ont pas pu être chargées." onRetry={() => report.mutate()} />;
}

type ChoiceProps<Key extends string> = { label: string; options: [Key, string][]; value: Key; onChange: (key: Key) => void };

function Choice<Key extends string>({ label, options, value, onChange }: ChoiceProps<Key>) {
  return (
    <ToggleButtonGroup aria-label={label} size="sm" selectionMode="single" disallowEmptySelection
      className="[--spacing:0.25rem]" selectedKeys={[value]} onSelectionChange={(keys) => onChange([...keys][0] as Key)}>
      {options.map(([key, text]) => (
        <ToggleButton key={key} id={key}
          className="data-[selected=true]:bg-[var(--primary)] data-[selected=true]:text-[var(--primary-foreground)]">
          {text}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}

type VisitorPanelProps = { report: SWRResponse<VisitorPoint[], Error>; period: VisitorPeriod; onChange: (period: VisitorPeriod) => void };

function VisitorPanel({ report, period, onChange }: VisitorPanelProps) {
  const actions = <Choice label="Période" options={periods} value={period} onChange={onChange} />;
  return (
    <Report report={report} skeleton={<ChartSkeleton />}>
      {(data) => <VisitorChart data={data} period={period} actions={actions} />}
    </Report>
  );
}

type ArticlePanelProps = { report: SWRResponse<ArticlePerformance[], Error>; metric: ArticleMetric; onChange: (metric: ArticleMetric) => void };

function ArticlePanel({ report, metric, onChange }: ArticlePanelProps) {
  const actions = <Choice label="Classement" options={metricChoices} value={metric} onChange={onChange} />;
  return (
    <Report report={report} skeleton={<ChartSkeleton />}>
      {(data) => <TopArticles articles={data} metric={metric} actions={actions} />}
    </Report>
  );
}

function PageHeader() {
  const { firstname } = Management.data as { firstname?: string };
  return (
    <header className="flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight">Tableau de bord</h1>
        <p className="text-sm text-[var(--muted-foreground)]">Salut {firstname} ! Voici l’activité du site en temps réel.</p>
      </div>
      <Link href="/cmgr/writing/new" className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-4 py-3 text-sm font-medium text-[var(--primary-foreground)]">
        <Plus className="size-4" aria-hidden />
        Écrire un article
      </Link>
    </header>
  );
}

export default function Dashboard() {
  const [period, setPeriod] = useState<VisitorPeriod>('daily');
  const [metric, setMetric] = useState<ArticleMetric>('views');
  const credentials = useManagerCredentials();
  const { metrics, visitors, articles } = useDashboardData(credentials, period, metric);
  const { visitors: recent } = useDashboardData(credentials, 'daily', metric);

  useDashboardRealtime(Main.socket, {
    onVisitors: () => { metrics.mutate(); visitors.mutate(); },
    onArticles: () => { metrics.mutate(); articles.mutate(); },
  });

  return (
    <div className="ui-element ui-fluid ui-scroll-y">
      <div className="admin-theme flex w-full flex-col gap-6 [--primary:#12172d] p-4 [--spacing:0.25rem] md:p-8">
        <PageHeader />
        <Report report={metrics} skeleton={<StatsSkeleton />}>
          {(data) => <DashboardStats stats={toStats(data, recent.data)} />}
        </Report>
        <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
          <div className="min-w-0 xl:col-span-2">
            <VisitorPanel report={visitors} period={period} onChange={setPeriod} />
          </div>
          <Report report={metrics} skeleton={<ChartSkeleton />}>
            {(data) => <ArticleStatusChart total={data.articles.total} published={data.articles.published} />}
          </Report>
        </div>
        <ArticlePanel report={articles} metric={metric} onChange={setMetric} />
      </div>
    </div>
  );
}

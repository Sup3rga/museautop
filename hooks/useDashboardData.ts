import useSWR from 'swr';

export type VisitorPeriod = 'hourly' | 'daily' | 'monthly';
export type ArticleMetric = 'views' | 'likes' | 'dislikes' | 'visites';

export type DashboardMetrics = {
  visitors: { current: number; today: number; visits: number };
  articles: { total: number; published: number };
  users: { active: number };
};

export type VisitorPoint = { label: string; visitors: number };
export type ArticlePerformance = { id: number; title: string; slug: string; value: number };

export type ManagerCredentials = { managerId: number; token: string; branchId: number };

async function fetchReport<Data>([url, managerId, token, branchId]: [string, number, string, number]) {
  const response = await fetch(url, {
    headers: {
      'x-manager-id': String(managerId),
      'x-manager-token': token,
      'x-branch-id': String(branchId),
    },
  });
  if (!response.ok) throw new Error(`Dashboard request failed (${response.status})`);
  const body: { data: Data } = await response.json();
  return body.data;
}

/** Pass `null` credentials while the session is not ready: nothing is fetched. */
function useReport<Data>(path: string, credentials: ManagerCredentials | null) {
  const key: [string, number, string, number] | null = credentials
    ? [`/api/admin/dashboard${path}`, credentials.managerId, credentials.token, credentials.branchId]
    : null;

  return useSWR<Data, Error>(key, fetchReport<Data>, { keepPreviousData: true });
}

export function useDashboardData(
  credentials: ManagerCredentials | null,
  period: VisitorPeriod = 'daily',
  metric: ArticleMetric = 'views',
) {
  const metrics = useReport<DashboardMetrics>('', credentials);
  const visitors = useReport<VisitorPoint[]>(`/visitors?period=${period}`, credentials);
  const articles = useReport<ArticlePerformance[]>(`/articles?metric=${metric}`, credentials);

  return { metrics, visitors, articles };
}

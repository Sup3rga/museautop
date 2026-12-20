'use client';

import type { ReactNode } from 'react';
import { Trophy } from 'lucide-react';
import { DashboardPanel } from '@/components/admin/dashboard-panel';
import type { ArticleMetric, ArticlePerformance } from '@/hooks/useDashboardData';

type TopArticlesProps = {
  articles: ArticlePerformance[];
  metric: ArticleMetric;
  actions: ReactNode;
};

const metricLabels: Record<ArticleMetric, string> = {
  views: 'Vues',
  likes: "J'aime",
  dislikes: "Je n'aime pas",
  visites: 'Visites',
};

const numberFormat = new Intl.NumberFormat('fr-FR');

function Row({ article, rank, highest }: { article: ArticlePerformance; rank: number; highest: number }) {
  const share = highest > 0 ? (article.value / highest) * 100 : 0;

  return (
    <tr className="border-t border-[var(--border)]">
      <td className="w-10 py-3 pl-3 tabular-nums text-[var(--muted-foreground)]">{rank}</td>
      <td className="max-w-0 truncate py-3 pr-4 font-medium" title={article.title}>{article.title}</td>
      <td className="hidden w-1/4 py-3 pr-4 md:table-cell" aria-hidden>
        <span className="block h-2 rounded-full bg-[var(--accent)]" style={{ width: `${share}%` }} />
      </td>
      <td className="w-24 py-3 pr-3 text-right tabular-nums">{numberFormat.format(article.value)}</td>
    </tr>
  );
}

function Ranking({ articles, metric }: Omit<TopArticlesProps, 'actions'>) {
  const highest = Math.max(...articles.map((article) => article.value));

  return (
    <table className="w-full text-sm">
      <thead className="bg-[var(--secondary)] text-left text-[var(--muted-foreground)]">
        <tr>
          <th scope="col" className="rounded-l-lg py-2 pl-3 font-normal">Rang</th>
          <th scope="col" className="py-2 font-normal">Article</th>
          <th className="hidden md:table-cell" aria-hidden />
          <th scope="col" className="rounded-r-lg py-2 pr-3 text-right font-normal">{metricLabels[metric]}</th>
        </tr>
      </thead>
      <tbody>
        {articles.map((article, index) => (
          <Row key={article.id} article={article} rank={index + 1} highest={highest} />
        ))}
      </tbody>
    </table>
  );
}

export function TopArticles({ articles, metric, actions }: TopArticlesProps) {
  return (
    <DashboardPanel icon={Trophy} title="Meilleurs articles" subtitle={`Classés par : ${metricLabels[metric]}`} actions={actions}>
      {articles.length === 0 ? (
        <p className="py-12 text-center text-sm text-[var(--muted-foreground)]">Aucun article à classer pour le moment.</p>
      ) : (
        <Ranking articles={articles} metric={metric} />
      )}
    </DashboardPanel>
  );
}

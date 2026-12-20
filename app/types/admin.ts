import type { Article, ArticleStats } from './articles';

export type DashboardMetrics = {
    totalArticles: number;
    totalViews: number;
    totalVisitors: number;
    totalComments: number;
};

export type ChartDataPoint = {
    label: string;
    value: number;
};

export type VisitorChartData = {
    periodStart: string;
    periodEnd: string;
    points: ChartDataPoint[];
};

export type ArticlePerformanceData = {
    articleId: Article['id'];
    title: Article['title'];
    stats: ArticleStats;
};

export type AdminUser = {
    id: string;
    name: string;
    email: string;
    role: 'admin' | 'editor';
    avatarUrl?: string;
};

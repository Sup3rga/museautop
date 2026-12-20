# Phase 6 : Admin — Dashboard with Charts

## 1. API endpoints

- `/app/api/admin/dashboard/route.ts` — KPIs (visitors, articles, users).
- `/app/api/admin/dashboard/visitors/route.ts` — Time-series (hourly/daily/monthly).
- `/app/api/admin/dashboard/articles/route.ts` — Top articles par metric.
- Backend : `Wayto.getDashboardMetrics()`, `getVisitorAnalytics()`, `getArticlePerformance()` dans `/server/controller/wayto.js`.

## 2. Composants UI

- `/components/admin/dashboard-stats.tsx` — metric cards (icon, label, value, trend).
- `/components/admin/visitor-chart.tsx` — Recharts AreaChart/BarChart. Props : `data`, `period`.
- `/components/admin/article-performance-chart.tsx` — HorizontalBarChart. Props : `articles`, `metric`.
- `/hooks/useDashboardData.ts` — SWR/TanStack Query.
- Responsive : 1-col mobile, 2-col tablet, 4-col desktop.

## 3. Refactor Dashboard

- Convertir `/ui/panel/pages/view/Dashboard.js` → `.tsx`.
- Real-time via socket.io existant.
- Loading skeletons, error boundaries.

## Contraintes

- Autorisation requise sur tous les API routes (check session/role).
- Pas d'exposition de données non autorisées.
- APRÈS chaque fichier : `npm run build 2>&1 | tail -20`.
- Diff ≤ 150 lignes/fichier.   

# Phase 1 : Foundation & Design System

Stack : Next.js 16 App Router, React 19, Tailwind CSS 4, TypeScript, HeroUI.

## 1. Design tokens & typography

- `/app/globals.css` : mapper les tokens de `.clinerules/style.md` en CSS custom properties.
- Configurer Tailwind 4 via `@theme` (couleurs, spacing, radius, shadow, fonts).
- Polices : Playfair Display (titres) + Inter (corps, min 14px) via `next/font`.
- Créer `/components/ui/typography.tsx` : `Headline`, `Standfirst`, `Body`, `Caption`, `Tag`.

## 2. UI primitives

- `/components/ui/article-card.tsx` — variantes : `default`, `featured`, `compact`. Props : `article: Article`, `variant`, `lazy?: boolean`.
- `/components/ui/lazy-content.tsx` — IntersectionObserver. Props : `children`, `threshold?: number`, `placeholder?: ReactNode`.
- `/components/ui/reading-progress.tsx` — Props : `progress: number`, `showEstimate?: boolean`.
- Utiliser HeroUI (Card, Image, Badge) quand pertinent.

## 3. Type definitions

- `/app/types/articles.ts` — Article, Author, Category, ArticleStats, ArticlesPageData, ReadingPageData
- `/app/types/admin.ts` — DashboardMetrics, ChartDataPoint, VisitorChartData, ArticlePerformanceData, AdminUser
- `/app/types/editor.ts` — TiptapEditorProps, ArticleThumbnail

## Contraintes

- camelCase, verb+noun, PascalCase composants, `use` prefix, kebab-case fichiers.
- Pas de `any`. Pas de magic numbers. Max 200 lignes/composant. Fonctions < 30 lignes.
- `'use client'` sur composants interactifs.
- Pas de gradient, pas de purple/indigo, pas de 3 cartes identiques, pas d'emoji-icônes.
- Primary #1a365d : 1× max par écran. Shadow cartes uniquement.
- Contraste 4.5:1. Touch targets 44×44px. Mobile-first.
- Pas de `dangerouslySetInnerHTML` sans DOMPurify.
- APRÈS chaque fichier : `npm run build 2>&1 | tail -20`. Corriger avant le suivant.
- Pas de pipe `|` ni redirection `/tmp/`.
- Diff ≤ 150 lignes/fichier.   

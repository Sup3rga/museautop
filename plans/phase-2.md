# Phase 2 : Public Site — Article Reading & Lazy Loading

## 1. Lazy-loading API & hook

- `/app/api/articles/[slug]/sections/route.ts` — retourne les sections d'un article par IDs.
- `/hooks/useArticleLazyLoad.ts` — IntersectionObserver, charge les sections au scroll.
- Modifier `Wayto.getReadingPageData()` dans `/server/controller/wayto.js` pour retourner les sections.

## 2. Refactor Reading page

- Mettre à jour `/app/(museautop)/articles/[slug]/page.tsx` (metadata, structured data SEO).
- Réécrire `/ui/site/pages/reading.tsx` : nouveaux composants, lazy-loading, progress tracking.
- Ajouter `useReadingProgress` hook (scroll analytics).

## 3. Modernize Articles listing

- Mettre à jour `/ui/site/pages/articles.tsx` avec `ArticleCard`.
- Ajouter infinite scroll / pagination.

## Contraintes

- (Mêmes contraintes que phase-1.md — voir `.clinerules/style.md`)
- Diff ≤ 150 lignes/fichier.   

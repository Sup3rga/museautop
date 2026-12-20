# Phase 8 : Polish & Validation

## Checklist

- [ ] Accessibilité : axe-core, fixer les violations.
- [ ] Performance : bundle analysis, lazy-load heavy components. Lighthouse target 90+.
- [ ] Visual QA : cross-browser, responsive breakpoints, dark mode.
- [ ] Sécurité : run security-audit skill (OWASP Top 10, CWE).
- [ ] Documentation : README, Storybook stories.

## Tests

- Vitest + React Testing Library : 80% coverage sur les nouveaux composants.
- Playwright : login → dashboard → create article → publish.
- axe-core en CI sur toutes les pages.

## Fichiers de test

- `__tests__/components/TiptapEditor.test.tsx`
- `__tests__/components/ArticleCard.test.tsx`
- `__tests__/components/ReadingProgress.test.tsx`
- `__tests__/hooks/useArticleLazyLoad.test.ts`
- `__tests__/hooks/useReadingProgress.test.ts`
- `__tests__/hooks/useDashboardData.test.ts`
- `__tests__/pages/reading.test.tsx`
- `__tests__/pages/admin-dashboard.test.tsx`
- `__tests__/pages/login.test.tsx`
- `__tests__/api/admin/dashboard.test.ts`

## Contraintes

- APRÈS chaque fichier : `npm run build 2>&1 | tail -20`.
- Diff ≤ 150 lignes/fichier.  

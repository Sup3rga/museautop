# Phase 3 : Legal Pages

## Fichiers

- `/app/(museautop)/legal/privacy/page.tsx` — Privacy Policy.
- `/app/(museautop)/legal/terms/page.tsx` — Terms & Conditions.
- `/app/(museautop)/legal/layout.tsx` — Layout partagé, navigation minimale.

## Intégration

- Ajouter les liens dans le footer et la navigation principale (`/app/(museautop)/layout.tsx`).

## Contraintes

- Typographie via `/components/ui/typography.tsx` (Phase 1).
- Pas de `dangerouslySetInnerHTML` sans sanitisation.
- Mobile-first, contraste 4.5:1.
- APRÈS chaque fichier : `npm run build 2>&1 | tail -20`.
- Diff ≤ 150 lignes/fichier.   

# Phase 4 : Admin — Login Redesign

## Fichiers

- Convertir `/ui/panel/pages/Login.js` → `/ui/panel/pages/Login.tsx` (functional component).
- Créer `/components/admin/login-form.tsx` — Props : `onSubmit`, `loading`, `error`.

## UI

- Card centrée, illustration brand, password visibility toggle, remember me.
- Form accessible : labels, error states, loading states.
- Utiliser HeroUI (Input, Button, Card) pour les éléments de base.

## Contraintes

- Pas de `any`. `'use client'` en haut.
- Validation côté client (Zod) avant submit.
- APRÈS chaque fichier : `npm run build 2>&1 | tail -20`.
- Diff ≤ 150 lignes/fichier.   

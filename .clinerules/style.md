# Style de code
- Variables : camelCase, préfixe `is`/`has`/`get`/`set` pour les booléens et getters
- Fonctions : verbe + nom (ex. `fetchArticles`, `handleLoginSubmit`)
- Composants : PascalCase
- Hooks : préfixe `use` (ex. `useArticleList`)
- Fichiers : kebab-case
- Pas de magic numbers, toujours des constantes nommées   
## Vérification obligatoire
- APRÈS chaque fichier créé/modifié : vérifier que TOUS les imports résolvent (pas de chemin mort)
- APRÈS chaque fichier : `npm run build 2>&1 | tail -20` — si erreur, corriger AVANT de passer au fichier suivant
- Ne JAMAIS générer un import vers un fichier qui n'existe pas encore
- Si un composant importé n'existe pas, le créer d'abord
- Ne JAMAIS utiliser de pipe (|) ni rediriger vers /tmp/   

## Patterns
- 'use client' en haut des composants interactifs
- Pas de 'any'
- Pas de magic numbers
- Max 200 lignes par composant

## Design Tokens
- Primary: #1a365d (1× par écran max)
- Accent: #e67e22
- Text: #1a1a1a / Muted: #6b7280
- BG: #ffffff / Surface: #f9fafb / Border: #e5e7eb
- Font titres: "Playfair Display", serif
- Font corps: "Inter", sans-serif (min 14px)
- Spacing: 8px (8, 16, 24, 32, 48, 64)
- Radius: 6px (boutons), 10px (cartes)
- Shadow: 0 1px 3px rgba(0,0,0,0.08) (cartes uniquement)

## Design — Interdits
- ✕ Gradient
- ✕ Purple/indigo
- ✕ 3 cartes identiques en rangée
- ✕ Shadow sur les inputs
- ✕ Emoji comme icônes
- ✕ Plus de 2 familles de polices
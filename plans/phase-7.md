# Phase 7 : Admin — Layout Modernization

## 1. Composants layout

- `/components/admin/sidebar-nav.tsx` — collapsible, icon-only / expanded. Props : `items`, `activeItem`, `onNavigate`, `collapsed`.
- `/components/admin/top-bar.tsx` — user menu, branch selector, notifications. Props : `user`, `onMenuAction`, `branch`, `onBranchChange`.
- Utiliser HeroUI (Sidebar, Navbar, Dropdown) quand pertinent.

## 2. Refactor Main

- Convertir `/ui/panel/pages/Main.js` → `.tsx`.
- Nouveau layout : SidebarNav + TopBar + content area.
- Responsive : sidebar drawer mobile, permanent desktop.

## 3. Migrer les vues admin

- Writing, Studio, Settings, Messages, Inbox, Community, User Info → nouveau layout.

## Contraintes

- Route guards : vérifier le role avant de rendre chaque vue.
- APRÈS chaque fichier : `npm run build 2>&1 | tail -20`.
- Diff ≤ 150 lignes/fichier.   

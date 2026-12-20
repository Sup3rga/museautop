# Phase 5 : Admin — Tiptap Migration & Thumbnail

## 1. Installer Tiptap, supprimer CKEditor

- Ajouter dans `package.json` :
  - `@tiptap/react`, `@tiptap/starter-kit`, `@tiptap/extension-image`, `@tiptap/extension-link`, `@tiptap/extension-placeholder`, `@tiptap/extension-task-list`, `@tiptap/extension-task-item`, `@tiptap/extension-table`, `@tiptap/extension-table-row`, `@tiptap/extension-table-cell`, `@tiptap/extension-table-header`, `@tiptap/extension-highlight`, `@tiptap/extension-text-align`
- Supprimer TOUS les packages `@ckeditor/*` et `ckeditor5-custom-build`.
- Supprimer `/ui/panel/components/ckeditor.js` et `/ckeditor5-custom-build/`.

## 2. Tiptap editor

- `/components/ui/tiptap-editor.tsx` — Props : `content`, `onChange`, `onReady`, `readOnly`, `placeholder`, `uploadAdapter`.
- `/lib/tiptap-extensions/ImageUpload.ts` — upload adapter.
- `/lib/tiptap-extensions/Figure.ts` — caption.
- `/lib/tiptap-extensions/ArticleThumbnail.ts` — thumbnail picker.
- Toolbar : headings, bold, italic, strike, code, lists, quote, link, image, table, task list, align, highlight, undo/redo.

## 3. Refactor Redactor

- Convertir `/ui/panel/pages/view/Redactor.js` → `.tsx`.
- Intégrer `TiptapEditor`, thumbnail grid pendant le draft.
- Mettre à jour `submit()`, `save()` pour Tiptap JSON/HTML.
- Supprimer `extractImg()` regex.

## 4. ArticleThumbnail

- Ajouter prop `draftMode` à `/ui/panel/components/ArticleThumbnail.tsx`.
- Intégrer avec Redactor.

## Contraintes

- Pas plus de 12 extensions Tiptap (ne pas charger tout).
- APRÈS chaque fichier : `npm run build 2>&1 | tail -20`.
- Diff ≤ 150 lignes/fichier.   

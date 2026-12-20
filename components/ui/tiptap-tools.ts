import type { ChainedCommands, Editor } from '@tiptap/react';
import {
  AlignCenter, AlignJustify, AlignLeft, AlignRight, Bold, Code, Columns3, Heading2, Heading3, Heading4,
  Highlighter, Italic, List, ListOrdered, ListTodo, type LucideIcon, Quote, Redo2, Rows3, Strikethrough,
  Table, Trash2, Undo2,
} from 'lucide-react';

export type Tool = {
  label: string;
  icon: LucideIcon;
  run: (editor: Editor) => void;
  isActive?: (editor: Editor) => boolean;
  isDisabled?: (editor: Editor) => boolean;
};

type Command = (chain: ChainedCommands) => ChainedCommands;

function tool(label: string, icon: LucideIcon, command: Command, active?: string | object): Tool {
  const run = (editor: Editor) => void command(editor.chain().focus()).run();
  if (!active) return { label, icon, run };
  const isActive = (editor: Editor) => editor.isActive(active as string);
  return { label, icon, run, isActive };
}

const heading = (level: 2 | 3 | 4, icon: LucideIcon) =>
  tool(`Titre ${level}`, icon, (chain) => chain.toggleHeading({ level }), { level });

const align = (value: string, label: string, icon: LucideIcon) =>
  tool(label, icon, (chain) => chain.setTextAlign(value), { textAlign: value });

export const toolGroups: Tool[][] = [
  [
    { ...tool('Annuler', Undo2, (chain) => chain.undo()), isDisabled: (editor) => !editor.can().undo() },
    { ...tool('Rétablir', Redo2, (chain) => chain.redo()), isDisabled: (editor) => !editor.can().redo() },
  ],
  [heading(2, Heading2), heading(3, Heading3), heading(4, Heading4)],
  [
    tool('Gras', Bold, (chain) => chain.toggleBold(), 'bold'),
    tool('Italique', Italic, (chain) => chain.toggleItalic(), 'italic'),
    tool('Barré', Strikethrough, (chain) => chain.toggleStrike(), 'strike'),
    tool('Code', Code, (chain) => chain.toggleCode(), 'code'),
    tool('Surligner', Highlighter, (chain) => chain.toggleHighlight(), 'highlight'),
  ],
  [
    tool('Liste à puces', List, (chain) => chain.toggleBulletList(), 'bulletList'),
    tool('Liste numérotée', ListOrdered, (chain) => chain.toggleOrderedList(), 'orderedList'),
    tool('Liste de tâches', ListTodo, (chain) => chain.toggleTaskList(), 'taskList'),
    tool('Citation', Quote, (chain) => chain.toggleBlockquote(), 'blockquote'),
    tool('Insérer un tableau', Table, (chain) => chain.insertTable({ rows: 3, cols: 3, withHeaderRow: true })),
  ],
  [
    align('left', 'Aligner à gauche', AlignLeft),
    align('center', 'Centrer', AlignCenter),
    align('right', 'Aligner à droite', AlignRight),
    align('justify', 'Justifier', AlignJustify),
  ],
];

export const tableTools: Tool[] = [
  tool('Ajouter une ligne', Rows3, (chain) => chain.addRowAfter()),
  tool('Ajouter une colonne', Columns3, (chain) => chain.addColumnAfter()),
  tool('Supprimer le tableau', Trash2, (chain) => chain.deleteTable()),
];

import { Extension, type Editor } from '@tiptap/core';
import type { Node as DocNode } from '@tiptap/pm/model';
import { Plugin } from '@tiptap/pm/state';
import { Decoration, DecorationSet } from '@tiptap/pm/view';

declare module '@tiptap/core' {
  interface Commands<ReturnType> {
    articleThumbnail: {
      setThumbnail: (src: string | null) => ReturnType;
    };
  }
}

const isImage = (node: DocNode) => node.type.name === 'image' || node.type.name === 'figure';

export function getArticleImages(editor: Editor): string[] {
  const sources = new Set<string>();
  editor.state.doc.descendants((node) => {
    if (isImage(node) && node.attrs.src) sources.add(node.attrs.src);
  });
  return [...sources];
}

function markThumbnail(doc: DocNode, selected: string | null) {
  if (!selected) return DecorationSet.empty;
  const marks: Decoration[] = [];
  doc.descendants((node, position) => {
    if (!isImage(node) || node.attrs.src !== selected) return;
    marks.push(Decoration.node(position, position + node.nodeSize, { class: 'is-thumbnail' }));
  });
  return DecorationSet.create(doc, marks);
}

export const ArticleThumbnail = Extension.create<object, { selected: string | null }>({
  name: 'articleThumbnail',

  addStorage() {
    return { selected: null };
  },

  addCommands() {
    return {
      setThumbnail: (src) => ({ tr, dispatch }) => {
        if (dispatch) {
          this.storage.selected = src;
          tr.setMeta('articleThumbnail', src);
        }
        return true;
      },
    };
  },

  addProseMirrorPlugins() {
    const { storage } = this;
    return [new Plugin({
      props: { decorations: (state) => markThumbnail(state.doc, storage.selected) },
    })];
  },
});

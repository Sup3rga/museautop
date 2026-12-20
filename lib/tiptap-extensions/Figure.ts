import { Node, mergeAttributes, type Editor } from '@tiptap/core';

function readImage(element: HTMLElement) {
  const image = element.querySelector('img');
  if (!image || element.querySelector('table')) return false;
  return { src: image.getAttribute('src'), alt: image.getAttribute('alt') };
}

// Enter in a caption leaves the figure instead of splitting it in two
function exitCaption(editor: Editor) {
  const { $from } = editor.state.selection;
  if ($from.parent.type.name !== 'figure') return false;
  const after = $from.after();
  return editor.chain().insertContentAt(after, { type: 'paragraph' }).setTextSelection(after + 1).run();
}

export const Figure = Node.create({
  name: 'figure',
  group: 'block',
  content: 'inline*',
  draggable: true,
  isolating: true,

  addAttributes() {
    return {
      src: { default: null, rendered: false },
      alt: { default: null, rendered: false },
    };
  },

  // Also reads the <figure class="image"> markup of articles written with CKEditor
  parseHTML() {
    return [{
      tag: 'figure',
      getAttrs: readImage,
      contentElement: (element) =>
        (element as HTMLElement).querySelector('figcaption') ?? document.createElement('figcaption'),
    }];
  },

  renderHTML({ node, HTMLAttributes }) {
    const { src, alt } = node.attrs;
    return ['figure', mergeAttributes({ class: 'image' }, HTMLAttributes),
      ['img', { src, alt }],
      ['figcaption', 0]];
  },

  addKeyboardShortcuts() {
    return { Enter: ({ editor }) => exitCaption(editor) };
  },
});

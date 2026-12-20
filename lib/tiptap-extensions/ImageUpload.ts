import { Extension, type Editor } from '@tiptap/core';
import { Plugin } from '@tiptap/pm/state';
import { z } from 'zod';
import UploadAdapter from '@/ui/panel/utils/UploadAdapter';

export type ImageUploader = (file: File) => Promise<string>;

const imageFileSchema = z.file().mime(['image/jpeg', 'image/png', 'image/gif', 'image/webp']);

export function createImageUploader(fileIndex = 'artimg'): ImageUploader {
  return async (file) => {
    const adapter = new UploadAdapter({ file: Promise.resolve(file) }, fileIndex);
    const result = (await adapter.upload()) as { default: string };
    return result.default;
  };
}

type UploadOptions = {
  upload: ImageUploader | null;
  onError: (message: string) => void;
};

export async function insertImages(editor: Editor, files: File[], options: UploadOptions, position?: number) {
  if (!options.upload) return;
  for (const file of files) {
    if (!imageFileSchema.safeParse(file).success) {
      options.onError(`${file.name} : format non pris en charge (JPEG, PNG, GIF ou WebP).`);
      continue;
    }
    try {
      const src = await options.upload(file);
      if (editor.isDestroyed) return;
      const at = Math.min(position ?? editor.state.selection.to, editor.state.doc.content.size);
      editor.chain().insertContentAt(at, { type: 'figure', attrs: { src } }).run();
    } catch {
      options.onError(`${file.name} : l'envoi a échoué, réessayez.`);
    }
  }
}

function takeImages(editor: Editor, list: FileList | undefined, options: UploadOptions, position?: number) {
  const files = Array.from(list ?? []).filter((file) => file.type.startsWith('image/'));
  if (!files.length || !options.upload || !editor.isEditable) return false;
  void insertImages(editor, files, options, position);
  return true;
}

export const ImageUpload = Extension.create<UploadOptions>({
  name: 'imageUpload',

  addOptions() {
    return { upload: null, onError: () => {} };
  },

  addProseMirrorPlugins() {
    const { editor, options } = this;
    return [new Plugin({
      props: {
        handlePaste: (_view, event) => takeImages(editor, event.clipboardData?.files, options),
        handleDrop: (view, event) => {
          const drop = view.posAtCoords({ left: event.clientX, top: event.clientY });
          const handled = takeImages(editor, event.dataTransfer?.files, options, drop?.pos);
          if (handled) event.preventDefault();
          return handled;
        },
      },
    })];
  },
});

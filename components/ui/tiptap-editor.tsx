'use client';

import { useEffect, useState } from 'react';
import { EditorContent, useEditor, type Content, type Editor, type JSONContent } from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Highlight from '@tiptap/extension-highlight';
import Image from '@tiptap/extension-image';
import Placeholder from '@tiptap/extension-placeholder';
import { TableKit } from '@tiptap/extension-table';
import TaskItem from '@tiptap/extension-task-item';
import TaskList from '@tiptap/extension-task-list';
import TextAlign from '@tiptap/extension-text-align';
import { ArticleThumbnail } from '@/lib/tiptap-extensions/ArticleThumbnail';
import { Figure } from '@/lib/tiptap-extensions/Figure';
import { ImageUpload, insertImages, type ImageUploader } from '@/lib/tiptap-extensions/ImageUpload';
import { TiptapToolbar } from './tiptap-toolbar';
import './tiptap-editor.css';

type TiptapEditorProps = {
  content: Content;
  onChange: (html: string, json: JSONContent) => void;
  onReady?: (editor: Editor) => void;
  readOnly?: boolean;
  placeholder?: string;
  uploadAdapter?: ImageUploader;
};

type ExtensionSettings = { placeholder: string; upload: ImageUploader | null; onError: (message: string) => void };

function buildExtensions({ placeholder, upload, onError }: ExtensionSettings) {
  return [
    StarterKit.configure({ heading: { levels: [2, 3, 4] }, link: { openOnClick: false } }),
    Placeholder.configure({ placeholder }),
    TextAlign.configure({ types: ['heading', 'paragraph'] }),
    Highlight, Image, Figure, TaskList, TaskItem.configure({ nested: true }),
    TableKit, ArticleThumbnail, ImageUpload.configure({ upload, onError }),
  ];
}

// Loads content that arrives after mount (draft or published article) without firing onChange
function useExternalContent(editor: Editor | null, content: Content) {
  useEffect(() => {
    if (!editor) return;
    const current = typeof content === 'string' ? editor.getHTML() : JSON.stringify(editor.getJSON());
    const next = typeof content === 'string' ? content : JSON.stringify(content);
    if (current !== next) editor.commands.setContent(content, { emitUpdate: false });
  }, [editor, content]);
}

export function TiptapEditor({
  content, onChange, onReady, readOnly = false, placeholder = 'Rédigez votre article', uploadAdapter,
}: TiptapEditorProps) {
  const [error, setError] = useState<string | null>(null);
  const upload = uploadAdapter ?? null;
  const editor = useEditor({
    extensions: buildExtensions({ placeholder, upload, onError: setError }),
    content,
    editable: !readOnly,
    immediatelyRender: false,
    shouldRerenderOnTransaction: true,
    editorProps: { attributes: { 'aria-label': "Contenu de l'article" } },
    onCreate: ({ editor }) => onReady?.(editor),
    onUpdate: ({ editor }) => onChange(editor.getHTML(), editor.getJSON()),
  });

  useExternalContent(editor, content);
  useEffect(() => editor?.setEditable(!readOnly, false), [editor, readOnly]);
  if (!editor) return null;

  const addFiles = (files: File[]) => {
    setError(null);
    void insertImages(editor, files, { upload, onError: setError });
  };

  return (
    <div className="tiptap-shell admin-theme">
      {!readOnly && <TiptapToolbar editor={editor} onFiles={upload ? addFiles : undefined} />}
      {error && <p role="alert" className="px-4 py-2 text-sm text-danger">{error}</p>}
      <EditorContent editor={editor} className="tiptap-sheet" />
    </div>
  );
}

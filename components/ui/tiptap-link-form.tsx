'use client';

import { useState, type FormEvent } from 'react';
import { Button, Input } from '@heroui/react';
import type { Editor } from '@tiptap/react';
import { z } from 'zod';

const linkSchema = z.url({ protocol: /^(https?|mailto)$/ });

export function LinkForm({ editor, onDone }: { editor: Editor; onDone: () => void }) {
  const [url, setUrl] = useState<string>(editor.getAttributes('link').href ?? '');
  const [invalid, setInvalid] = useState(false);

  function apply(event: FormEvent) {
    event.preventDefault();
    const result = linkSchema.safeParse(url.trim());
    setInvalid(!result.success);
    if (!result.success) return;
    editor.chain().focus().extendMarkRange('link').setLink({ href: result.data }).run();
    onDone();
  }

  function remove() {
    editor.chain().focus().extendMarkRange('link').unsetLink().run();
    onDone();
  }

  return (
    <form onSubmit={apply} noValidate className="tiptap-link-form">
      <Input autoFocus aria-label="Adresse du lien" aria-invalid={invalid} placeholder="https://"
        className="min-w-0 flex-1" value={url} onChange={(event) => setUrl(event.target.value)} />
      <Button type="submit" size="sm">Appliquer le lien</Button>
      {editor.isActive('link') && <Button size="sm" variant="ghost" onPress={remove}>Retirer le lien</Button>}
      {invalid && <p role="alert" className="w-full text-sm text-danger">Saisissez une adresse complète, par exemple https://exemple.com</p>}
    </form>
  );
}

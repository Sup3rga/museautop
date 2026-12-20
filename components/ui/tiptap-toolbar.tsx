'use client';

import { useRef, useState } from 'react';
import { Button } from '@heroui/react';
import type { Editor } from '@tiptap/react';
import { ImagePlus, Link2 } from 'lucide-react';
import { tableTools, toolGroups, type Tool } from './tiptap-tools';
import { LinkForm } from './tiptap-link-form';

type ToolButtonProps = Pick<Tool, 'label' | 'icon'> & {
  active?: boolean;
  disabled?: boolean;
  onPress: () => void;
};

function ToolButton({ label, icon: Icon, active = false, disabled, onPress }: ToolButtonProps) {
  return (
    <Button isIconOnly size="sm" variant={active ? 'primary' : 'ghost'} aria-label={label} aria-pressed={active}
      isDisabled={disabled} onPress={onPress}>
      <Icon className="size-4" aria-hidden />
    </Button>
  );
}

function ToolGroup({ editor, tools }: { editor: Editor; tools: Tool[] }) {
  return (
    <div className="tiptap-tool-group">
      {tools.map((tool) => (
        <ToolButton key={tool.label} label={tool.label} icon={tool.icon} active={tool.isActive?.(editor)}
          disabled={tool.isDisabled?.(editor)} onPress={() => tool.run(editor)} />
      ))}
    </div>
  );
}

function ImageButton({ onFiles }: { onFiles: (files: File[]) => void }) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <>
      <ToolButton label="Ajouter une image" icon={ImagePlus} onPress={() => input.current?.click()} />
      <input ref={input} type="file" hidden multiple accept="image/jpeg,image/png,image/gif,image/webp"
        onChange={(event) => {
          onFiles(Array.from(event.target.files ?? []));
          event.target.value = '';
        }} />
    </>
  );
}

type ToolbarProps = { editor: Editor; onFiles?: (files: File[]) => void };

export function TiptapToolbar({ editor, onFiles }: ToolbarProps) {
  const [linkOpen, setLinkOpen] = useState(false);

  return (
    <div className="tiptap-toolbar">
      <div role="toolbar" aria-label="Mise en forme" className="tiptap-tool-row">
        {toolGroups.map((tools) => <ToolGroup key={tools[0].label} editor={editor} tools={tools} />)}
        <div className="tiptap-tool-group">
          <ToolButton label="Lien" icon={Link2} active={editor.isActive('link')}
            onPress={() => setLinkOpen(!linkOpen)} />
          {onFiles && <ImageButton onFiles={onFiles} />}
        </div>
        {editor.isActive('table') && <ToolGroup editor={editor} tools={tableTools} />}
      </div>
      {linkOpen && <LinkForm editor={editor} onDone={() => setLinkOpen(false)} />}
    </div>
  );
}

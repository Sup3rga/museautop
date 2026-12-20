import {useEffect, useRef} from 'react';
import {EditorContent, useEditor} from '@tiptap/react';
import StarterKit from '@tiptap/starter-kit';
import Image from '@tiptap/extension-image';
import {Bold, Heading2, ImagePlus, Italic, List, ListOrdered, Quote} from 'lucide-react';

const ACTIONS = [
    {name: 'bold', label: 'Gras', icon: Bold, run: chain => chain.toggleBold()},
    {name: 'italic', label: 'Italique', icon: Italic, run: chain => chain.toggleItalic()},
    {name: 'heading', label: 'Titre', icon: Heading2, run: chain => chain.toggleHeading({level: 2})},
    {name: 'bulletList', label: 'Liste', icon: List, run: chain => chain.toggleBulletList()},
    {name: 'orderedList', label: 'Liste numérotée', icon: ListOrdered, run: chain => chain.toggleOrderedList()},
    {name: 'blockquote', label: 'Citation', icon: Quote, run: chain => chain.toggleBlockquote()},
];

function ToolbarButton({label, active, onClick, icon: Icon}) {
    const background = active ? 'bg-black/10' : '';
    return (
        <button type="button" title={label} aria-label={label} aria-pressed={active}
            className={`p-2 rounded ${background}`} onClick={onClick}>
            <Icon size={18}/>
        </button>
    );
}

function ImageButton({editor, onUpload}) {
    const input = useRef(null);
    const insertImage = async (event) => {
        const file = event.target.files[0];
        event.target.value = '';
        if (!file) return;
        const src = await onUpload(file);
        editor.chain().focus().setImage({src}).run();
    };
    return (
        <>
            <ToolbarButton label="Image" icon={ImagePlus} onClick={() => input.current.click()}/>
            <input ref={input} type="file" accept="image/*" hidden onChange={insertImage}/>
        </>
    );
}

function Toolbar({editor, onUpload}) {
    return (
        <div className="flex flex-wrap gap-1 border-b border-black/10">
            {ACTIONS.map(action => (
                <ToolbarButton key={action.name} label={action.label} icon={action.icon}
                    active={editor.isActive(action.name)}
                    onClick={() => action.run(editor.chain().focus()).run()}/>
            ))}
            {onUpload && <ImageButton editor={editor} onUpload={onUpload}/>}
        </div>
    );
}

const readHtml = editor => editor.isEmpty ? '' : editor.getHTML();

export default function Editor({data, onChange, onUpload}) {
    const editor = useEditor({
        extensions: [StarterKit, Image],
        content: data,
        immediatelyRender: false,
        shouldRerenderOnTransaction: true,
        onUpdate: ({editor}) => onChange(readHtml(editor)),
    });

    useEffect(() => {
        if (!editor || data === readHtml(editor)) return;
        editor.commands.setContent(data, {emitUpdate: false});
    }, [editor, data]);

    if (!editor) return null;
    return (
        <div className="w-full">
            <Toolbar editor={editor} onUpload={onUpload}/>
            <EditorContent editor={editor} className="p-2 [&_.ProseMirror]:min-h-40 [&_.ProseMirror]:outline-none"/>
        </div>
    );
}

export type TiptapEditorProps = {
    initialContent?: string;
    placeholder?: string;
    isEditable?: boolean;
    onChange: (html: string) => void;
};

export type ArticleThumbnail = {
    url: string;
    alt: string;
    width: number;
    height: number;
};

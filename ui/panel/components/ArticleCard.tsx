import Link from 'next/link';
import { Eye, ImageIcon, ThumbsDown, ThumbsUp } from 'lucide-react';
import Ressources from '../utils/Ressources';

type Person = { id?: number | string; firstname: string; lastname: string };

export type AdminArticle = {
    id?: number | string;
    title?: string;
    caption?: string;
    category?: { id?: number | string; name: string };
    stats?: { views: number; likes: number; dislikes: number };
    createdBy?: Person;
    modifiedBy?: Person | null;
};

const CARD = 'flex flex-col overflow-hidden rounded-2xl border border-[#e7e8ee] bg-white';

function fullName(person?: Person | null) {
    if (!person) return '';
    return `${person.firstname} ${person.lastname}`;
}

function Cover({ caption, category }: Pick<AdminArticle, 'caption' | 'category'>) {
    const image = caption ? { backgroundImage: `url(${JSON.stringify(caption)})` } : undefined;
    return (
        <div style={image} className="relative flex aspect-video items-center justify-center bg-[#e3ebff] bg-cover bg-center">
            {caption ? null : <ImageIcon aria-hidden className="size-8 text-[#5b6075]" />}
            {category && (
                <span className="absolute bottom-2 left-2 rounded-lg bg-[#12172d] px-2 py-1 text-xs font-semibold text-[#d3bcff]">
                    {category.name}
                </span>
            )}
        </div>
    );
}

function Byline({ createdBy, modifiedBy }: Pick<AdminArticle, 'createdBy' | 'modifiedBy'>) {
    const isEditedByOther = Boolean(modifiedBy) && modifiedBy?.id !== createdBy?.id;
    return (
        <span className="flex flex-col text-xs text-[#5b6075]">
            <span className="truncate">Par {fullName(createdBy)}</span>
            {isEditedByOther && <span className="truncate">Modifié par {fullName(modifiedBy)}</span>}
        </span>
    );
}

function Stats({ stats }: Pick<AdminArticle, 'stats'>) {
    const items = [
        { label: 'Vues', value: stats?.views ?? 0, Glyph: Eye },
        { label: "J'aime", value: stats?.likes ?? 0, Glyph: ThumbsUp },
        { label: "Je n'aime pas", value: stats?.dislikes ?? 0, Glyph: ThumbsDown },
    ];
    return (
        <span className="mt-auto flex gap-4 border-t border-[#e7e8ee] pt-2 text-xs font-semibold text-[#5b6075]">
            {items.map(({ label, value, Glyph }) => (
                <span key={label} title={label} className="flex items-center gap-1">
                    <Glyph aria-hidden className="size-3.5" />
                    {value}
                    <span className="sr-only">{label}</span>
                </span>
            ))}
        </span>
    );
}

export function ArticleCard({ article }: { article: AdminArticle }) {
    if (!('id' in article)) {
        return <div aria-hidden className={`${CARD} h-64 animate-pulse bg-[#e7e8ee]! motion-reduce:animate-none`} />;
    }
    return (
        <Link href={Ressources.setupRef('/writing/new/' + article.id)}
            className={`${CARD} text-[#12172d]! no-underline! transition-colors hover:border-[#d3bcff] focus-visible:outline-2 focus-visible:outline-[#12172d]`}>
            <Cover caption={article.caption} category={article.category} />
            <span className="flex flex-1 flex-col gap-2 p-3">
                <span className="line-clamp-2 text-sm font-bold leading-snug">{article.title}</span>
                <Byline createdBy={article.createdBy} modifiedBy={article.modifiedBy} />
                <Stats stats={article.stats} />
            </span>
        </Link>
    );
}

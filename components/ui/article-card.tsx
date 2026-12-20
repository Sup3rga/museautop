import Image from 'next/image';
import Link from 'next/link';

import { LazyContent } from '@/components/ui/lazy-content';
import { Caption, Headline, Standfirst, Tag } from '@/components/ui/typography';
import { cn } from '@/lib/utils';

// Temporary shape until app/types/articles.ts (plan section 3) exists.
export type Article = {
    title: string;
    href: string;
    excerpt?: string;
    imageUrl?: string;
    category?: string;
    publishedAt?: string;
};

type ArticleCardVariant = 'default' | 'featured' | 'compact';

type ArticleCardProps = {
    article: Article;
    variant?: ArticleCardVariant;
    lazy?: boolean;
};

const VARIANT_STYLES: Record<
    ArticleCardVariant,
    { root: string; media: string; title: string; sizes: string }
> = {
    default: {
        root: 'flex-col',
        media: 'aspect-video w-full',
        title: 'text-xl',
        sizes: '(min-width: 768px) 33vw, 100vw',
    },
    featured: {
        root: 'flex-col md:flex-row',
        media: 'aspect-video w-full md:aspect-auto md:min-h-80 md:w-3/5',
        title: 'text-2xl md:text-3xl',
        sizes: '(min-width: 768px) 60vw, 100vw',
    },
    compact: {
        root: 'min-h-11 flex-row items-center',
        media: 'size-12 shrink-0',
        title: 'text-base',
        sizes: '96px',
    },
};

function ArticleMedia({ article, variant }: { article: Article; variant: ArticleCardVariant }) {
    if (!article.imageUrl) return null;
    const styles = VARIANT_STYLES[variant];

    return (
        <div className={cn('relative', styles.media)}>
            <Image
                src={article.imageUrl}
                alt=""
                fill
                sizes={styles.sizes}
                className="object-cover"
                unoptimized
            />
        </div>
    );
}

function ArticleSummary({ article, variant }: { article: Article; variant: ArticleCardVariant }) {
    const isCompact = variant === 'compact';

    return (
        <div className="flex flex-1 flex-col items-start justify-center gap-1 p-2">
            {article.category && !isCompact && <Tag>{article.category}</Tag>}
            <Headline as="h3" className={VARIANT_STYLES[variant].title}>
                {article.title}
            </Headline>
            {article.excerpt && !isCompact && <Standfirst>{article.excerpt}</Standfirst>}
            {article.publishedAt && <Caption>{article.publishedAt}</Caption>}
        </div>
    );
}

export function ArticleCard({ article, variant = 'default', lazy = false }: ArticleCardProps) {
    const card = (
        <Link
            href={article.href}
            className={cn(
                'flex overflow-hidden rounded-card bg-card text-card-foreground shadow-card',
                VARIANT_STYLES[variant].root,
            )}
        >
            <ArticleMedia article={article} variant={variant} />
            <ArticleSummary article={article} variant={variant} />
        </Link>
    );

    if (!lazy) return card;

    return <LazyContent placeholder={<div className="min-h-24 rounded-card bg-muted" />}>{card}</LazyContent>;
}

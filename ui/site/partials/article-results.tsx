"use client";

import {Fragment} from "react";
import ArticleCard from "@/ui/site/partials/article-card";
import ThemeCloud, {ThemeCount} from "@/ui/site/partials/theme-cloud";
import {useInfiniteScroll} from "@/hooks/use-infinite-scroll";
import type {ArticleSummary} from "@/lib/article-summary";

// Mobile only: themes are slipped between articles instead of preceding them.
const FIRST_BREAK = 5;
const BREAK_EVERY = 6;
const THEMES_PER_BREAK = 6;

function getBreakIndex(position: number) {
    const offset = position - FIRST_BREAK;
    if (offset < 0 || offset % BREAK_EVERY !== 0) {
        return -1;
    }
    return offset / BREAK_EVERY;
}

function countBreaks(total: number) {
    if (total < FIRST_BREAK) {
        return 0;
    }
    return Math.floor((total - FIRST_BREAK) / BREAK_EVERY) + 1;
}

type ThemeBreakProps = {
    chunk: ThemeCount[];
    themes: ThemeCount[];
    activeTheme: string;
    onSelect: (theme: string) => void;
};

function ThemeBreak({chunk, themes, activeTheme, onSelect}: ThemeBreakProps) {
    if (chunk.length === 0) {
        return null;
    }
    const selectAndRewind = (theme: string) => {
        onSelect(theme);
        document.getElementById("articles")?.scrollIntoView();
    };
    return (
        <aside className="archive-theme-break" aria-label="Thèmes">
            <ThemeCloud themes={chunk} scale={themes} activeTheme={activeTheme} onSelect={selectAndRewind}/>
        </aside>
    );
}

type ArticleResultsProps = {
    articles: ArticleSummary[];
    hasMore: boolean;
    hasError: boolean;
    loadMore: () => void;
    emptyMessage: string;
    themes: ThemeCount[];
    activeTheme: string;
    onSelectTheme: (theme: string) => void;
};

export default function ArticleResults({articles, hasMore, hasError, loadMore, emptyMessage, themes, activeTheme, onSelectTheme}: ArticleResultsProps) {
    const sentinelRef = useInfiniteScroll(hasMore && !hasError, loadMore);
    const ranked = [...themes].sort((a, b) => b.count - a.count);
    const breakProps = {themes, activeTheme, onSelect: onSelectTheme};
    const getChunk = (index: number) => {
        if (index < 0) {
            return [];
        }
        return ranked.slice(index * THEMES_PER_BREAK, (index + 1) * THEMES_PER_BREAK);
    };

    return (
        <div className="archive-grid">
            {articles.length === 0 && !hasError && <p className="archive-empty">{emptyMessage}</p>}
            {articles.map((article, index) => (
                <Fragment key={article.id}>
                    <ArticleCard article={article} position={index + 1}/>
                    <ThemeBreak chunk={getChunk(getBreakIndex(index + 1))} {...breakProps}/>
                </Fragment>
            ))}
            {hasError && <p className="archive-empty" role="alert">Le chargement a échoué. Réessayez.</p>}
            {(hasMore || hasError) && (
                <div ref={sentinelRef} className="archive-more">
                    <button type="button" onClick={loadMore}>Voir plus d&apos;articles</button>
                </div>
            )}
            {!hasMore && <ThemeBreak chunk={ranked.slice(countBreaks(articles.length) * THEMES_PER_BREAK)} {...breakProps}/>}
        </div>
    );
}

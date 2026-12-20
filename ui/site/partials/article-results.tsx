"use client";

import Articles from "@/server/data/Articles";
import ArticleCard from "@/ui/site/partials/article-card";
import {useInfiniteScroll} from "@/hooks/use-infinite-scroll";

const PAGE_SIZE = 10;

type ArticleResultsProps = {articles: Articles[]; emptyMessage: string};

export default function ArticleResults({articles, emptyMessage}: ArticleResultsProps) {
    const {visibleCount, hasMore, loadMore, sentinelRef} = useInfiniteScroll(articles.length, PAGE_SIZE);

    return (
        <div className="archive-grid">
            {articles.length === 0 && <p className="archive-empty">{emptyMessage}</p>}
            {articles.slice(0, visibleCount).map((article, index) => (
                <ArticleCard article={article} position={index + 1} key={article.id}/>
            ))}
            {hasMore && (
                <div ref={sentinelRef} className="archive-more">
                    <button type="button" onClick={loadMore}>Voir plus d&apos;articles</button>
                </div>
            )}
        </div>
    );
}

"use client";

import Category from "@/server/data/Category";
import Articles from "@/server/data/Articles";
import {motion} from "framer-motion"
import ArticleCard from "@/ui/site/partials/article-card";
import {useInfiniteScroll} from "@/hooks/use-infinite-scroll";

const PAGE_SIZE = 10;

interface _ArticlesProps{
    totalArticles: number
    themes: string[]
    categories: Category[]
    articles: Articles[]
}
export default function ArticlesPage({totalArticles, themes, categories, articles} : _ArticlesProps){
    const {visibleCount, hasMore, loadMore, sentinelRef} = useInfiniteScroll(articles.length, PAGE_SIZE);
    return (
        <div id="articles" className="page">
            <header className="archive-masthead">
                <h1 className="archive-title">Tous les articles</h1>
                <p className="archive-count">{totalArticles} articles publiés, mis à jour en continu.</p>
            </header>

            <div className="filter-bar hidden!">
                <button className="filter-chip active">Tout</button>
                {
                    categories.map((category)=>(
                        <button className="filter-chip" key={category.id}>{category.name}</button>
                    ))
                }
            </div>

            <div className={themes.length > 0 ? "archive-body archive-body-split" : "archive-body"}>
                {themes.length > 0 && (
                    <aside className="archive-themes" aria-labelledby="archive-themes-title">
                        <h2 id="archive-themes-title">Thèmes</h2>
                        <ul>
                            {themes.map((theme) => (
                                <li key={theme}>{theme}</li>
                            ))}
                        </ul>
                    </aside>
                )}
                <div className="archive-grid">
                    {articles.length === 0 && (
                        <p className="archive-empty">Aucun article pour le moment. Revenez bientôt.</p>
                    )}
                    {articles.slice(0, visibleCount).map((article, index) => (
                        <ArticleCard article={article} position={index + 1} key={article.id}/>
                    ))}
                    {hasMore && (
                        <div ref={sentinelRef} className="archive-more">
                            <button type="button" onClick={loadMore}>Voir plus d&apos;articles</button>
                        </div>
                    )}
                </div>
            </div>
        </div>

    )
}
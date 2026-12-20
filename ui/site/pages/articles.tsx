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
            <section className="articles-hero">
                <div className="articles-hero-inner">
                    <div>
                        <p className="section-label mb-[16px]">02 — Archives</p>
                        <h1 className="articles-hero-title">Tous les<br/><em>articles.</em></h1>
                    </div>
                    <div className={"text-right"}>
                        <p className="articles-count">{totalArticles} articles publiés</p>
                        <p className={"text-[0.8rem] text-[color:var(--muted)] font-[300]"}>Mis à jour en continu</p>
                    </div>
                </div>
            </section>

            <div className="filter-bar hidden!">
                <button className="filter-chip active">Tout</button>
                {
                    categories.map((category)=>(
                        <button className="filter-chip" key={category.id}>{category.name}</button>
                    ))
                }
            </div>

            <div className="articles-body flex! flex-col-reverse! lg:flex-row!">
                <div className="articles-list flex-[3]">
                    {articles.slice(0, visibleCount).map((article, index) => (
                        <ArticleCard article={article} position={index + 1} key={article.id}/>
                    ))}
                    {hasMore && (
                        <div ref={sentinelRef} className="flex justify-center py-8">
                            <button type="button" onClick={loadMore} className="rounded-[6px] border border-[#e5e7eb] px-4 py-2 text-[#1a365d]">
                                Voir plus d&apos;articles
                            </button>
                        </div>
                    )}
                </div>

                <aside className="articles-sidebar flex-[1]">
                    <div className="sidebar-section">
                        <h3 className="sidebar-title">Explorer par thème</h3>
                        <div className="sidebar-tags">
                            {themes.map((theme, key)=>(
                                <span className="tag-pill" key={key}>{theme}</span>
                            ))}
                        </div>
                    </div>

                    <div className="sidebar-section hidden">
                        <h3 className="sidebar-title">Les plus lus</h3>
                        <div className="sidebar-recent">
                            <div className="sidebar-recent-item">
                                <div className="sidebar-recent-thumb">🎵</div>
                                <p className="sidebar-recent-title">Comment le Konpa digital est devenu une religion</p>
                            </div>
                            <div className="sidebar-recent-item">
                                <div className="sidebar-recent-thumb">🎤</div>
                                <p className="sidebar-recent-title">BélO : portrait d'un artiste intemporel</p>
                            </div>
                            <div className="sidebar-recent-item">
                                <div className="sidebar-recent-thumb">📖</div>
                                <p className="sidebar-recent-title">Dany Laferrière à l'Académie Française</p>
                            </div>
                            <div className="sidebar-recent-item">
                                <div className="sidebar-recent-thumb">🎬</div>
                                <p className="sidebar-recent-title">Cinéma haïtien : silence et résistance</p>
                            </div>
                        </div>
                    </div>
                </aside>
            </div>
        </div>

    )
}
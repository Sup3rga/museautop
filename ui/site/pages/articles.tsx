"use client";

import ArticleResults from "@/ui/site/partials/article-results";
import ThemeCloud, {ThemeCount} from "@/ui/site/partials/theme-cloud";
import {useArticleArchive} from "@/hooks/use-article-archive";
import type {ArticlePage} from "@/lib/article-summary";

interface _ArticlesProps{
    totalArticles: number
    themes: ThemeCount[]
    firstPage: ArticlePage
    initialTheme: string
}
export default function ArticlesPage({totalArticles, themes, firstPage, initialTheme} : _ArticlesProps){
    const archive = useArticleArchive(firstPage, initialTheme);
    const {query, setQuery, theme, setTheme} = archive;
    const isFiltered = query.trim() !== "" || theme !== "";
    const emptyMessage = isFiltered
        ? "Aucun article ne correspond. Essayez un autre mot ou retirez le thème."
        : "Aucun article pour le moment. Revenez bientôt.";
    return (
        <div id="articles" className="page">
            <header className="archive-masthead">
                <h1 className="archive-title">Tous les articles</h1>
                <p className="archive-count">{totalArticles} articles publiés, mis à jour en continu.</p>
                <form role="search" className="archive-search" onSubmit={(event) => event.preventDefault()}>
                    <input
                        type="search"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Rechercher un titre, un artiste, un auteur"
                        aria-label="Rechercher un article"
                    />
                </form>
                {isFiltered && (
                    <p className="archive-status" role="status">
                        {archive.isSearching ? "Recherche…" : `${archive.total} résultat(s)`}
                        {theme && ` pour #${theme}`}
                        <button type="button" onClick={() => { setQuery(""); setTheme(""); }}>Tout afficher</button>
                    </p>
                )}
            </header>

            <div className={themes.length > 0 ? "archive-body archive-body-split" : "archive-body"}>
                {themes.length > 0 && (
                    <aside className="archive-themes" aria-labelledby="archive-themes-title">
                        <h2 id="archive-themes-title">Thèmes</h2>
                        <ThemeCloud themes={themes} activeTheme={theme} onSelect={setTheme}/>
                    </aside>
                )}
                <ArticleResults
                    articles={archive.articles}
                    hasMore={archive.hasMore}
                    hasError={archive.hasError}
                    loadMore={archive.loadMore}
                    emptyMessage={emptyMessage}
                    themes={themes}
                    activeTheme={theme}
                    onSelectTheme={setTheme}
                />
            </div>
        </div>

    )
}
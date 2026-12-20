"use client";

import {useState} from "react";
import Category from "@/server/data/Category";
import Articles from "@/server/data/Articles";
import ArticleResults from "@/ui/site/partials/article-results";
import ThemeCloud, {ThemeCount} from "@/ui/site/partials/theme-cloud";
import {filterArticles} from "@/lib/article-search";

interface _ArticlesProps{
    totalArticles: number
    themes: ThemeCount[]
    categories: Category[]
    articles: Articles[]
    initialTheme: string
}
export default function ArticlesPage({totalArticles, themes, categories, articles, initialTheme} : _ArticlesProps){
    const [query, setQuery] = useState("");
    const [theme, setTheme] = useState(initialTheme);
    const results = filterArticles(articles, query, theme);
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
                        {results.length} résultat(s){theme && ` pour #${theme}`}
                        <button type="button" onClick={() => { setQuery(""); setTheme(""); }}>Tout afficher</button>
                    </p>
                )}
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
                        <ThemeCloud themes={themes} activeTheme={theme} onSelect={setTheme}/>
                    </aside>
                )}
                <ArticleResults key={`${theme}|${query}`} articles={results} emptyMessage={emptyMessage}/>
            </div>
        </div>

    )
}
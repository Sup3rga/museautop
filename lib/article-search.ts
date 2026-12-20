import type Articles from "@/server/data/Articles";

// Lowercases and strips accents so "evenement" matches "Événement".
function normalize(text: string) {
    return text.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

function hasTheme(article: Articles, theme: string) {
    const names = (article.theme || "").split(/ *, */).map(normalize);
    return names.includes(normalize(theme));
}

function getSearchableText(article: Articles) {
    const author = article.createdBy;
    const authorName = author ? `${author.firstname} ${author.lastname}` : "";
    return normalize([article.title, article.resume, article.theme, article.category?.name, authorName].join(" "));
}

export function filterArticles(articles: Articles[], query: string, theme: string) {
    const words = normalize(query).split(/\s+/).filter(Boolean);
    return articles.filter((article) => {
        if (theme && !hasTheme(article, theme)) {
            return false;
        }
        const text = getSearchableText(article);
        return words.every((word) => text.includes(word));
    });
}

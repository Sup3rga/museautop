"use client";

import {useCallback, useEffect, useRef, useState} from "react";
import type {ArticlePage} from "@/lib/article-summary";

const SEARCH_DELAY = 300;

async function fetchPage(query: string, theme: string, offset: number, signal?: AbortSignal): Promise<ArticlePage> {
    const params = new URLSearchParams({q: query, theme, offset: String(offset)});
    const response = await fetch(`/api/articles?${params}`, {signal});
    if (!response.ok) {
        throw new Error("Chargement impossible");
    }
    return response.json();
}

function useDebouncedValue(value: string, delay: number) {
    const [debounced, setDebounced] = useState(value);
    useEffect(() => {
        const timer = setTimeout(() => setDebounced(value), delay);
        return () => clearTimeout(timer);
    }, [value, delay]);
    return debounced;
}

export function useArticleArchive(initialPage: ArticlePage, initialTheme: string) {
    const [query, setQuery] = useState("");
    const [theme, setTheme] = useState(initialTheme);
    const search = useDebouncedValue(query.trim(), SEARCH_DELAY);
    const filterKey = JSON.stringify([search, theme]);
    const [page, setPage] = useState({...initialPage, key: JSON.stringify(["", initialTheme])});
    const [failedKey, setFailedKey] = useState("");
    const [attempt, setAttempt] = useState(0);
    const loadingKey = useRef("");
    const isStale = page.key !== filterKey;
    const hasError = failedKey === filterKey;

    useEffect(() => {
        if (!isStale) {
            return;
        }
        const controller = new AbortController();
        fetchPage(search, theme, 0, controller.signal)
            .then((result) => setPage({...result, key: filterKey}))
            .catch(() => !controller.signal.aborted && setFailedKey(filterKey));
        return () => controller.abort();
    }, [isStale, search, theme, filterKey, attempt]);

    const loadMore = useCallback(async () => {
        if (isStale) {
            // the first page failed: run the search effect again
            setFailedKey("");
            setAttempt((count) => count + 1);
            return;
        }
        if (loadingKey.current === filterKey) {
            return;
        }
        loadingKey.current = filterKey;
        setFailedKey("");
        try {
            const next = await fetchPage(search, theme, page.articles.length);
            setPage((current) => current.key !== filterKey ? current : {
                ...current, total: next.total, articles: [...current.articles, ...next.articles]
            });
        } catch {
            setFailedKey(filterKey);
        }
        loadingKey.current = "";
    }, [isStale, search, theme, filterKey, page.articles.length]);

    return {
        query, setQuery, theme, setTheme, loadMore, hasError,
        articles: page.articles,
        total: page.total,
        isSearching: !hasError && (isStale || query.trim() !== search),
        hasMore: page.articles.length < page.total,
    };
}

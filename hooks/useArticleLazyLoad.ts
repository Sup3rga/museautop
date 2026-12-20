"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const PRELOAD_MARGIN = "200px 0px";

export type ArticleSection = { id: string; html: string };

export function useArticleLazyLoad(slug: string) {
    const [sections, setSections] = useState<Record<string, string>>({});
    const [hasError, setHasError] = useState(false);
    const observerRef = useRef<IntersectionObserver | null>(null);
    const elementsRef = useRef(new Set<Element>());

    const loadSections = useCallback(async (ids: string[]) => {
        const query = new URLSearchParams({ ids: ids.join(",") });
        try {
            const response = await fetch(`/api/articles/${encodeURIComponent(slug)}/sections?${query}`);
            if (!response.ok) throw new Error(response.statusText);
            const body: { sections: ArticleSection[] } = await response.json();
            const loaded = Object.fromEntries(body.sections.map((section) => [section.id, section.html]));
            setSections((current) => ({ ...current, ...loaded }));
        } catch {
            setHasError(true);
        }
    }, [slug]);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            const visible = entries.filter((entry) => entry.isIntersecting);
            const ids = visible.map((entry) => entry.target.id);
            visible.forEach((entry) => {
                observer.unobserve(entry.target);
                elementsRef.current.delete(entry.target);
            });
            if (ids.length > 0) loadSections(ids);
        }, { rootMargin: PRELOAD_MARGIN });
        observerRef.current = observer;
        elementsRef.current.forEach((element) => observer.observe(element));
        return () => observer.disconnect();
    }, [loadSections]);

    // Ref callback for each placeholder; its `id` attribute must be the section id.
    const registerSection = useCallback((element: HTMLElement | null) => {
        if (element === null) return;
        elementsRef.current.add(element);
        observerRef.current?.observe(element);
    }, []);

    return { sections, registerSection, hasError };
}

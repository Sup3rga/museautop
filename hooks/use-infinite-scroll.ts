"use client";

import {useCallback, useEffect, useRef, useState} from "react";

const PRELOAD_MARGIN = "200px 0px";

export function useInfiniteScroll(totalItems: number, pageSize: number) {
    const [visibleCount, setVisibleCount] = useState(pageSize);
    const sentinelRef = useRef<HTMLDivElement>(null);
    const hasMore = visibleCount < totalItems;

    const loadMore = useCallback(() => {
        setVisibleCount((count) => count + pageSize);
    }, [pageSize]);

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel || !hasMore) {
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            if (entries.some((entry) => entry.isIntersecting)) {
                observer.disconnect();
                loadMore();
            }
        }, {rootMargin: PRELOAD_MARGIN});
        observer.observe(sentinel);

        return () => observer.disconnect();
    }, [hasMore, loadMore, visibleCount]);

    return {visibleCount, hasMore, loadMore, sentinelRef};
}

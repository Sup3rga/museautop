"use client";

import {useEffect, useRef} from "react";

const PRELOAD_MARGIN = "200px 0px";

export function useInfiniteScroll(isActive: boolean, loadMore: () => void) {
    const sentinelRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const sentinel = sentinelRef.current;
        if (!sentinel || !isActive) {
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
    }, [isActive, loadMore]);

    return sentinelRef;
}

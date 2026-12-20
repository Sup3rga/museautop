'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

const DEFAULT_THRESHOLD = 0.1;

type LazyContentProps = {
    children: ReactNode;
    threshold?: number;
    placeholder?: ReactNode;
};

function useHasEnteredView(threshold: number) {
    const containerRef = useRef<HTMLDivElement>(null);
    const [hasEntered, setHasEntered] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (!entry.isIntersecting) return;
                setHasEntered(true);
                observer.disconnect();
            },
            { threshold },
        );
        observer.observe(container);
        return () => observer.disconnect();
    }, [threshold]);

    return { containerRef, hasEntered };
}

export function LazyContent({
    children,
    threshold = DEFAULT_THRESHOLD,
    placeholder = null,
}: LazyContentProps) {
    const { containerRef, hasEntered } = useHasEnteredView(threshold);

    return (
        <div ref={containerRef} className="min-h-1">
            {hasEntered ? children : placeholder}
        </div>
    );
}

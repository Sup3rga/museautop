'use client';

import {RefObject, useEffect, useRef, useState} from "react";

const COMPLETE_PERCENT = 100;
const VIEW_THRESHOLD_PERCENT = 0.5;

function getReadingPercent(element: HTMLElement): number {
    const {top, height} = element.getBoundingClientRect();
    const scrollableHeight = height - window.innerHeight;
    if (scrollableHeight <= 0) return COMPLETE_PERCENT;
    const percent = (-top / scrollableHeight) * COMPLETE_PERCENT;
    return Math.min(COMPLETE_PERCENT, Math.max(0, percent));
}

export function useReadingProgress(
    targetRef: RefObject<HTMLElement | null>,
    onStartReading: () => Promise<unknown>,
): number {
    const [progress, setProgress] = useState(0);
    const hasStarted = useRef(false);
    const startCallback = useRef(onStartReading);

    useEffect(() => {
        startCallback.current = onStartReading;
    }, [onStartReading]);

    useEffect(() => {
        function handleScroll() {
            if (!targetRef.current) return;
            const percent = getReadingPercent(targetRef.current);
            setProgress(Math.round(percent));
            if (hasStarted.current || percent < VIEW_THRESHOLD_PERCENT) return;
            hasStarted.current = true;
            startCallback.current().catch((error) => {
                console.log("Reading error : ", error);
                hasStarted.current = false;
            });
        }

        window.addEventListener("scroll", handleScroll, {passive: true});
        return () => window.removeEventListener("scroll", handleScroll);
    }, [targetRef]);

    return progress;
}

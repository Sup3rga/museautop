'use client';

import { Caption } from '@/components/ui/typography';

const MIN_PROGRESS = 0;
const MAX_PROGRESS = 100;

type ReadingProgressProps = {
    progress: number;
    showEstimate?: boolean;
};

function clampProgress(progress: number) {
    if (Number.isNaN(progress)) return MIN_PROGRESS;
    return Math.min(MAX_PROGRESS, Math.max(MIN_PROGRESS, Math.round(progress)));
}

export function ReadingProgress({ progress, showEstimate = false }: ReadingProgressProps) {
    const readPercent = clampProgress(progress);

    return (
        <div className="w-full">
            <div
                role="progressbar"
                aria-label="Reading progress"
                aria-valuenow={readPercent}
                aria-valuemin={MIN_PROGRESS}
                aria-valuemax={MAX_PROGRESS}
                className="h-1 w-full bg-border"
            >
                <div className="h-full bg-foreground" style={{ width: `${readPercent}%` }} />
            </div>
            {showEstimate && <Caption>{MAX_PROGRESS - readPercent}% left to read</Caption>}
        </div>
    );
}

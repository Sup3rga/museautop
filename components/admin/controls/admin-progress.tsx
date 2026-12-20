'use client';

import { ProgressBar } from '@heroui/react';

export function AdminProgress({ value = 0 }: { value?: number }) {
  return (
    <ProgressBar aria-label="Progression" isIndeterminate={!value} value={value} className="w-full">
      <ProgressBar.Track>
        <ProgressBar.Fill />
      </ProgressBar.Track>
    </ProgressBar>
  );
}

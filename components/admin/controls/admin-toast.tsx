'use client';

import type { ReactNode } from 'react';
import { AdminButton } from './admin-button';

type AdminToastProps = { open: boolean; message: ReactNode; onClose: () => void };

export function AdminToast({ open, message, onClose }: AdminToastProps) {
  if (!open) return null;

  return (
    <div role="status" className="fixed bottom-4 left-4 z-[1400] flex max-w-[calc(100vw-2rem)] items-center gap-4 rounded-2xl bg-[#12172d] py-2 pr-2 pl-5 text-sm text-white shadow-xl">
      <span>{message}</span>
      <AdminButton onClick={onClose} className="text-[#d3bcff]!">Ok</AdminButton>
    </div>
  );
}

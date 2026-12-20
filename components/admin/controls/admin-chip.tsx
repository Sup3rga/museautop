'use client';

import { X } from 'lucide-react';
import type { ReactNode } from 'react';

type AdminChipProps = {
  label: ReactNode;
  variant?: 'filled' | 'outlined';
  color?: 'default' | 'warning' | 'success';
  icon?: ReactNode;
  className?: string;
  onClick?: () => void;
  onDelete?: () => void;
};

const FILLED = {
  default: 'border-transparent bg-[#e7e8ee] text-[#12172d]',
  warning: 'border-transparent bg-[#ffd8a8] text-[#5c3200]',
  success: 'border-transparent bg-[#c3efd0] text-[#0f4d27]',
};

const OUTLINED = {
  default: 'border-[#c9ccd8] text-[#12172d]',
  warning: 'border-[#d98a2b] text-[#8a4b00]',
  success: 'border-[#3a9c5f] text-[#1c6b3b]',
};

export function AdminChip(props: AdminChipProps) {
  const { label, variant = 'filled', color = 'default', icon, className = '', onClick, onDelete } = props;
  const tone = variant === 'filled' ? FILLED[color] : OUTLINED[color];

  return (
    <span className={`inline-flex items-center gap-1 rounded-full border border-solid px-3 py-1 text-sm ${tone} ${className}`}>
      <span role={onClick ? 'button' : undefined} tabIndex={onClick ? 0 : undefined} onClick={onClick}
        onKeyDown={(event) => event.key === 'Enter' && onClick?.()}
        className={`inline-flex items-center gap-1 ${onClick ? 'cursor-pointer' : ''}`}>
        {icon}
        {label}
      </span>
      {onDelete && (
        <button type="button" aria-label="Retirer" onClick={onDelete}
          className="flex min-h-0! cursor-pointer border-0 bg-transparent p-0 text-current">
          <X className="size-4" aria-hidden />
        </button>
      )}
    </span>
  );
}

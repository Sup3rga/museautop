'use client';

import { Button } from '@heroui/react';
import type { MouseEvent, ReactNode } from 'react';

type AdminButtonProps = {
  children?: ReactNode;
  variant?: 'text' | 'contained' | 'outlined';
  color?: 'error' | 'warning';
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  disabled?: boolean;
  onClick?: (event: MouseEvent<Element>) => void;
  className?: string;
};

const VARIANTS = { text: 'ghost', contained: 'primary', outlined: 'outline' } as const;

const TONES = {
  error: { text: 'text-[#c42b3a]!', contained: 'bg-[#c42b3a]! text-white!', outlined: 'text-[#c42b3a]!' },
  warning: { text: 'text-[#a85b00]!', contained: 'bg-[#a85b00]! text-white!', outlined: 'text-[#a85b00]!' },
};

export function AdminButton(props: AdminButtonProps) {
  const { variant = 'text', color, startIcon, endIcon, disabled, onClick, className = '', children } = props;
  const tone = color ? TONES[color][variant] : '';

  return (
    <Button
      variant={VARIANTS[variant]}
      isDisabled={disabled}
      onClick={onClick}
      className={`h-9! min-h-9! rounded-xl! px-3.5! text-sm font-semibold ${tone} ${className}`}
    >
      {startIcon}
      {children}
      {endIcon}
    </Button>
  );
}

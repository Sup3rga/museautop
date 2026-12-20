'use client';

import { Button } from '@heroui/react';
import type { CSSProperties, MouseEvent, ReactNode } from 'react';

type AdminIconButtonProps = {
  children: ReactNode;
  label: string;
  disabled?: boolean;
  onClick?: (event: MouseEvent<Element>) => void;
  className?: string;
  style?: CSSProperties;
};

export function AdminIconButton({ children, label, disabled, onClick, className = '', style }: AdminIconButtonProps) {
  return (
    <Button
      isIconOnly
      variant="ghost"
      aria-label={label}
      isDisabled={disabled}
      onClick={onClick}
      style={style}
      className={`size-10! min-h-10! rounded-full! ${className}`}
    >
      {children}
    </Button>
  );
}

'use client';

import { Avatar } from '@heroui/react';
import type { ReactNode } from 'react';

type AdminAvatarProps = {
  src?: string | null;
  children: ReactNode;
  className?: string;
  overlay?: ReactNode;
};

export function AdminAvatar({ src, children, className = '', overlay }: AdminAvatarProps) {
  return (
    <Avatar className={`relative shrink-0 rounded-xl ${className}`}>
      {src && <Avatar.Image src={src} alt="" />}
      <Avatar.Fallback>{children}</Avatar.Fallback>
      {overlay}
    </Avatar>
  );
}

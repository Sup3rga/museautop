'use client';

import { Popover } from '@heroui/react';
import type { MouseEvent, ReactNode } from 'react';

export type AdminMenuItem = {
  className?: string;
  click?: (event: MouseEvent<HTMLButtonElement>, onClose: () => void) => void;
  component?: ReactNode;
  icon?: ReactNode;
  label?: ReactNode;
};

type AdminMenuProps = {
  el: HTMLElement | null;
  onClose: () => void;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
  list: AdminMenuItem[];
};

export function AdminMenu({ el, onClose, onClick, list }: AdminMenuProps) {
  return (
    <Popover.Content triggerRef={{ current: el }} isOpen={Boolean(el)}
      onOpenChange={(isOpen) => !isOpen && onClose()} placement="bottom end">
      <Popover.Dialog className="flex min-w-48 flex-col p-1.5">
        {list.map((item, index) => (
          <button key={index} type="button"
            onClick={(event) => { onClick?.(event); item.click?.(event, onClose); }}
            className={`flex min-h-10! cursor-pointer items-center gap-3 rounded-xl! border-0 bg-transparent px-3 text-left text-sm hover:bg-[#d3bcff]/30 ${item.className ?? ''}`}>
            {item.component ?? <>{item.icon}<span>{item.label}</span></>}
          </button>
        ))}
      </Popover.Dialog>
    </Popover.Content>
  );
}

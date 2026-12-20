'use client';

import { Button, Popover } from '@heroui/react';
import { Plus } from 'lucide-react';
import { useState, type ReactNode } from 'react';

export type FabAction = { label: string; icon: ReactNode; onClick: () => void };

type AdminFabProps = { label: string; actions?: FabAction[]; onClick?: () => void };

const fabClass = 'size-12! min-h-12! rounded-2xl! bg-[#12172d]! text-white! shadow-lg';

export function AdminFab({ label, actions, onClick }: AdminFabProps) {
  const [open, setOpen] = useState(false);
  const position = 'absolute right-4 bottom-[70px] z-10';

  if (!actions) {
    return (
      <Button isIconOnly aria-label={label} onPress={onClick} className={`${position} ${fabClass}`}>
        <Plus aria-hidden />
      </Button>
    );
  }

  return (
    <div className={position}>
      <Popover isOpen={open} onOpenChange={setOpen}>
        <Button isIconOnly aria-label={label} className={fabClass}>
          <Plus aria-hidden />
        </Button>
        <Popover.Content placement="top end">
          <Popover.Dialog className="flex flex-col gap-1 p-2">
            {actions.map((action) => (
              <Button key={action.label} variant="ghost" className="justify-start! gap-3"
                onPress={() => { setOpen(false); action.onClick(); }}>
                {action.icon}
                {action.label}
              </Button>
            ))}
          </Popover.Dialog>
        </Popover.Content>
      </Popover>
    </div>
  );
}

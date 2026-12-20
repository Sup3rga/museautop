'use client';

import { Drawer } from '@heroui/react';
import { SidebarLink, type PanelNavItem } from './panel-sidebar';

type MobileNavDrawerProps = {
  projectName: string;
  items: PanelNavItem[];
  open: boolean;
  onClose: () => void;
  className?: string;
};

export function MobileNavDrawer({ projectName, items, open, onClose, className = '' }: MobileNavDrawerProps) {
  return (
    <Drawer>
      <Drawer.Backdrop isOpen={open} onOpenChange={(isOpen) => !isOpen && onClose()}>
        <Drawer.Content placement="left">
          <Drawer.Dialog className={`admin-theme w-72 bg-[#12172d] text-white [--spacing:0.25rem] ${className}`}>
            <Drawer.CloseTrigger />
            <Drawer.Header>
              <Drawer.Heading className="text-base font-bold text-white">{projectName}</Drawer.Heading>
            </Drawer.Header>
            <Drawer.Body>
              <nav className="flex flex-col gap-1.5">
                {items.map((item) => (
                  <SidebarLink key={item.route} item={item} expanded onNavigate={onClose} />
                ))}
              </nav>
            </Drawer.Body>
          </Drawer.Dialog>
        </Drawer.Content>
      </Drawer.Backdrop>
    </Drawer>
  );
}

'use client';

import { useState, type ReactNode } from 'react';
import { MobileNavDrawer } from './mobile-nav-drawer';
import { PanelHeader } from './panel-header';
import { PanelSidebar, type PanelNavItem } from './panel-sidebar';
import { useSidebarExpanded } from './use-sidebar-expanded';

type PanelShellProps = {
  projectName: string;
  items: PanelNavItem[];
  topBar: Omit<Parameters<typeof PanelHeader>[0], 'onOpenMenu'>;
  fontClassName: string;
  children: ReactNode;
};

export function PanelShell({ projectName, items, topBar, fontClassName, children }: PanelShellProps) {
  const [isExpanded, toggleExpanded] = useSidebarExpanded();
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  return (
    <div className={`${fontClassName} flex h-dvh w-screen overflow-hidden bg-[#eeeef0]`}>
      <PanelSidebar
        projectName={projectName}
        items={items}
        expanded={isExpanded}
        onToggle={toggleExpanded}
      />
      <MobileNavDrawer
        projectName={projectName}
        items={items}
        open={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        className={fontClassName}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <PanelHeader {...topBar} onOpenMenu={() => setIsDrawerOpen(true)} />
        <main className="mx-[0.5rem] mb-[0.5rem] min-h-0 flex-1 overflow-hidden rounded-3xl bg-white bg-[radial-gradient(circle_at_100%_0%,#d3bcff_0,transparent_30%),radial-gradient(circle_at_0%_100%,#e3ebff_0,transparent_30%)] shadow-xl shadow-black/10 md:mx-[0.75rem] md:mb-[0.75rem]">
          <div className="ui-container ui-size-fluid ui-fluid-height overflow-auto p-[0.3em]">{children}</div>
        </main>
      </div>
    </div>
  );
}

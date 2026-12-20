import { LayoutDashboard, MessageSquare, Mic2, PanelLeft, PenLine, Users, type LucideIcon } from 'lucide-react';
import Link from 'next/link';

export type PanelNavItem = {
  route: string;
  href: string;
  label: string;
  active: boolean;
};

export const PANEL_NAV_ICONS: Record<string, LucideIcon> = {
  '/': LayoutDashboard,
  '/writing': PenLine,
  '/studio': Mic2,
  '/communauty': Users,
  '/messenging': MessageSquare,
};

type PanelSidebarProps = {
  projectName: string;
  items: PanelNavItem[];
  expanded: boolean;
  onToggle: () => void;
};

type SidebarLinkProps = { item: PanelNavItem; expanded: boolean; onNavigate?: () => void };

export function SidebarLink({ item, expanded, onNavigate }: SidebarLinkProps) {
  const Icon = PANEL_NAV_ICONS[item.route] ?? LayoutDashboard;
  const tone = item.active ? 'bg-white text-[#12172d]' : 'text-white/70 hover:bg-white/10 hover:text-white';
  const tile = item.active ? 'bg-[#d3bcff]/50' : 'bg-white/10';

  return (
    <Link
      href={item.href}
      onClick={onNavigate}
      title={item.label}
      aria-current={item.active ? 'page' : undefined}
      className={`flex items-center gap-3 rounded-2xl p-1.5 text-sm font-medium no-underline transition-colors focus-visible:outline-2 focus-visible:outline-[#d3bcff] ${tone}`}
    >
      <span className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${tile}`}>
        <Icon className="size-5" aria-hidden />
      </span>
      <span className={expanded ? 'truncate' : 'sr-only'}>{item.label}</span>
    </Link>
  );
}

export function PanelSidebar({ projectName, items, expanded, onToggle }: PanelSidebarProps) {
  const width = expanded ? 'w-60' : 'w-[4.75rem]';

  return (
    <aside className={`admin-theme my-3 ml-3 hidden shrink-0 flex-col rounded-3xl bg-[#12172d] gap-6 px-3 py-5 transition-[width] duration-300 [--spacing:0.25rem] motion-reduce:transition-none md:flex ${width}`}>
      <div className="flex items-center gap-3 px-1.5 text-white">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white p-1">
          <img src="/assets/logo.png" alt={expanded ? '' : projectName} className="size-full object-contain" />
        </span>
        {expanded && <span className="truncate text-base font-bold">{projectName}</span>}
      </div>
      <nav className="flex flex-1 flex-col gap-1.5">
        {items.map((item) => (
          <SidebarLink key={item.route} item={item} expanded={expanded} />
        ))}
      </nav>
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        aria-label={expanded ? 'Réduire le menu' : 'Agrandir le menu'}
        className="flex min-h-10! w-full cursor-pointer items-center justify-center rounded-xl! border-0 bg-white/5 text-white/70 hover:text-white"
      >
        <PanelLeft className="size-5" aria-hidden />
      </button>
    </aside>
  );
}

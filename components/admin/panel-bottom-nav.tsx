import { LayoutDashboard } from 'lucide-react';
import Link from 'next/link';
import { PANEL_NAV_ICONS, type PanelNavItem } from './panel-sidebar';

export function PanelBottomNav({ items }: { items: PanelNavItem[] }) {
  return (
    <nav className="admin-theme mx-2 mb-2 flex shrink-0 justify-around rounded-2xl bg-[#12172d] px-2 py-2 [--spacing:0.25rem] md:hidden">
      {items.map((item) => {
        const Icon = PANEL_NAV_ICONS[item.route] ?? LayoutDashboard;
        const tone = item.active ? 'bg-white text-[#12172d]' : 'text-white/70';

        return (
          <Link
            key={item.route}
            href={item.href}
            aria-label={item.label}
            aria-current={item.active ? 'page' : undefined}
            className={`flex size-11 items-center justify-center rounded-2xl ${tone}`}
          >
            <Icon className="size-5" aria-hidden />
          </Link>
        );
      })}
    </nav>
  );
}

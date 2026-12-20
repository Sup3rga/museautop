import { ArrowLeft, Menu } from 'lucide-react';
import { PanelUserMenu, type PanelUserMenuProps } from './panel-user-menu';

type PanelHeaderProps = PanelUserMenuProps & {
  title: string;
  canGoBack: boolean;
  onBack: () => void;
  onOpenMenu: () => void;
};

export function PanelHeader({ title, canGoBack, onBack, onOpenMenu, ...userMenu }: PanelHeaderProps) {
  return (
    <header className="admin-theme flex h-16 shrink-0 items-center gap-3 px-3 text-[#12172d] [--spacing:0.25rem]">
      <button
        type="button"
        onClick={onOpenMenu}
        aria-label="Ouvrir le menu"
        className="flex size-10 min-h-10! shrink-0 cursor-pointer items-center justify-center rounded-xl! border-0 bg-white text-[#12172d] hover:bg-[#d3bcff]/40 md:hidden"
      >
        <Menu className="size-5" aria-hidden />
      </button>
      {canGoBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Retour"
          className="flex size-10 min-h-10! shrink-0 cursor-pointer items-center justify-center rounded-xl! border-0 bg-white text-[#12172d] hover:bg-[#d3bcff]/40"
        >
          <ArrowLeft className="size-5" aria-hidden />
        </button>
      )}
      <img src="/assets/logo.png" alt="Mus Au Top" className="size-9 shrink-0 object-contain md:hidden" />
      <span className="min-w-0 flex-1 truncate text-lg font-bold">{title}</span>
      <PanelUserMenu {...userMenu} />
    </header>
  );
}

'use client';

import { Button, Popover } from '@heroui/react';
import { Check, ChevronDown, LogOut, Settings, UserRound, type LucideIcon } from 'lucide-react';
import { useState } from 'react';

export type PanelUserMenuProps = {
  user: { firstname: string; nickname: string; avatar?: string };
  branches: Record<string, string>;
  branch: number;
  onBranchChange: (branch: number) => void;
  onAccount: () => void;
  onSettings?: () => void;
  onLogout: () => void;
};

const ITEM_CLASS = 'flex min-h-10! w-full cursor-pointer items-center gap-3 rounded-xl! border-0 bg-transparent px-3 text-left text-sm hover:bg-[var(--secondary)]';

function MenuAction({ icon: Icon, label, onPress }: { icon: LucideIcon; label: string; onPress: () => void }) {
  return (
    <button type="button" className={ITEM_CLASS} onClick={onPress}>
      <Icon className="size-4" aria-hidden />
      {label}
    </button>
  );
}

function BranchList({ branches, branch, onSelect }: { branches: Record<string, string>; branch: number; onSelect: (id: number) => void }) {
  return (
    <fieldset className="m-0 border-0 border-b border-[var(--border)] p-0 pb-2">
      <legend className="px-3 py-1 text-xs text-[var(--muted-foreground)]">Filiale</legend>
      {Object.entries(branches).map(([id, name]) => (
        <button key={id} type="button" aria-pressed={Number(id) === branch} className={ITEM_CLASS} onClick={() => onSelect(Number(id))}>
          <span className="flex-1 truncate">{name}</span>
          {Number(id) === branch && <Check className="size-4 text-[var(--accent)]" aria-hidden />}
        </button>
      ))}
    </fieldset>
  );
}

export function PanelUserMenu({ user, branches, branch, onBranchChange, onAccount, onSettings, onLogout }: PanelUserMenuProps) {
  const [open, setOpen] = useState(false);
  const closeThen = (action: () => void) => () => {
    setOpen(false);
    action();
  };

  return (
    <Popover isOpen={open} onOpenChange={setOpen}>
      <Button className="h-auto min-h-11! gap-3 rounded-2xl! bg-transparent px-2 text-[#12172d] hover:bg-white">
        <span className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#12172d] text-sm font-semibold text-white">
          {user.avatar ? <img src={user.avatar} alt="" className="size-full object-cover" /> : user.firstname.charAt(0).toUpperCase()}
        </span>
        <span className="hidden text-left leading-tight sm:block">
          <span className="block text-sm font-semibold">{user.firstname}</span>
          <span className="block text-xs text-[#5b6075]">{user.nickname}</span>
        </span>
        <ChevronDown className="size-4 text-[#5b6075]" aria-hidden />
      </Button>
      <Popover.Content placement="bottom end" className="admin-theme w-64 rounded-2xl [--spacing:0.25rem]">
        <Popover.Dialog className="flex flex-col gap-1 p-2">
          <BranchList branches={branches} branch={branch} onSelect={(id) => closeThen(() => onBranchChange(id))()} />
          <MenuAction icon={UserRound} label="Mon compte" onPress={closeThen(onAccount)} />
          {onSettings && <MenuAction icon={Settings} label="Gestion du site" onPress={closeThen(onSettings)} />}
          <MenuAction icon={LogOut} label="Déconnexion" onPress={closeThen(onLogout)} />
        </Popover.Dialog>
      </Popover.Content>
    </Popover>
  );
}

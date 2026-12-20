'use client';

import { Button } from '@heroui/react';
import { LogOut, RotateCw, Unplug } from 'lucide-react';
import type { ReactNode } from 'react';

export const SIGNED_OUT_MESSAGE = 'Vous allez être déconnecté(e)';

type ReloadViewProps = {
  message: ReactNode;
  onRetry?: () => void;
};

export function ReloadView({ message, onRetry }: ReloadViewProps) {
  const isSignedOut = message === SIGNED_OUT_MESSAGE;
  const Icon = isSignedOut ? LogOut : Unplug;

  return (
    <div role="alert" className="admin-theme mx-auto flex min-h-[60vh] max-w-md flex-col items-center justify-center px-6 text-center text-[#12172d] [--spacing:0.25rem]">
      <span className="mb-6 flex size-16 items-center justify-center rounded-2xl bg-[#12172d]/6">
        <Icon aria-hidden className="size-7" />
      </span>
      <h2 className="text-xl font-bold text-balance">
        {isSignedOut ? 'Votre session a expiré' : 'Le chargement a échoué'}
      </h2>
      <p className="mt-2 text-sm leading-relaxed text-[#12172d]/65">{message}</p>
      {onRetry && !isSignedOut && (
        <Button variant="primary" className="mt-6 rounded-xl!" onPress={onRetry}>
          <RotateCw aria-hidden className="size-4" />
          Recharger
        </Button>
      )}
    </div>
  );
}
